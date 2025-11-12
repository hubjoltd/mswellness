import { useEffect, useState } from "react";
import { Droplet, Plus, Settings, Bell, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { localStorageService } from "@/lib/localStorage";
import { notificationService } from "@/lib/notifications";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Water() {
  const [glasses, setGlasses] = useState(0);
  const [goal, setGoal] = useState(8);
  const [settings, setSettings] = useState(localStorageService.getWaterSettings());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const today = localStorageService.getTodayKey();
    const waterData = localStorageService.getWaterIntake(today);
    const prefs = localStorageService.getPreferences();

    if (waterData) {
      setGlasses(waterData.glasses);
      setGoal(waterData.goal);
    } else {
      setGoal(prefs.waterGoal);
    }

    const savedSettings = localStorageService.getWaterSettings();
    if (savedSettings.enabled) {
      notificationService.scheduleWaterReminders(
        savedSettings.intervalMinutes,
        savedSettings.startTime,
        savedSettings.endTime
      );
    }

    return () => {
      notificationService.stopWaterReminders();
    };
  }, []);

  const handleLogGlass = () => {
    const today = localStorageService.getTodayKey();
    const newGlasses = glasses + 1;
    
    localStorageService.saveWaterIntake(today, {
      date: today,
      glasses: newGlasses,
      goal,
      timestamps: [],
    });

    setGlasses(newGlasses);
    
    toast({
      title: "Water logged!",
      description: `${newGlasses} of ${goal} glasses today`,
    });
  };

  const handleSaveSettings = async () => {
    localStorageService.saveWaterSettings(settings);
    
    if (settings.enabled) {
      const hasPermission = await notificationService.requestPermission();
      if (hasPermission) {
        notificationService.scheduleWaterReminders(
          settings.intervalMinutes,
          settings.startTime,
          settings.endTime
        );
        toast({
          title: "Water reminders enabled",
          description: "Note: Reminders only work while the app is open. Keep this tab active for notifications.",
        });
      } else {
        toast({
          title: "Permission required",
          description: "Please enable notifications in your browser settings",
          variant: "destructive",
        });
      }
    } else {
      notificationService.stopWaterReminders();
      toast({
        title: "Settings saved",
        description: "Water reminders have been disabled",
      });
    }

    setSettingsOpen(false);
  };

  const progress = Math.min((glasses / goal) * 100, 100);

  return (
    <div className="flex flex-col min-h-screen pb-24 px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground mb-1" data-testid="text-header">
            Water Tracker
          </h1>
          <p className="text-muted-foreground" data-testid="text-subtitle">Stay hydrated throughout the day</p>
        </div>
        <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" data-testid="button-water-settings">
              <Settings className="w-5 h-5" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Water Reminder Settings</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Reminders</Label>
                  <p className="text-xs text-muted-foreground">
                    Get notifications to drink water
                  </p>
                </div>
                <Switch
                  checked={settings.enabled}
                  onCheckedChange={(enabled) =>
                    setSettings({ ...settings, enabled })
                  }
                  data-testid="switch-reminders"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="interval">Reminder Interval (minutes)</Label>
                <Input
                  id="interval"
                  type="number"
                  value={settings.intervalMinutes}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      intervalMinutes: parseInt(e.target.value) || 60,
                    })
                  }
                  data-testid="input-interval"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={settings.startTime}
                    onChange={(e) =>
                      setSettings({ ...settings, startTime: e.target.value })
                    }
                    data-testid="input-start-time"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={settings.endTime}
                    onChange={(e) =>
                      setSettings({ ...settings, endTime: e.target.value })
                    }
                    data-testid="input-end-time"
                  />
                </div>
              </div>

              <Button onClick={handleSaveSettings} className="w-full" data-testid="button-save-settings">
                Save Settings
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="max-w-2xl mx-auto w-full">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-center">Today's Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-6xl font-bold font-display text-foreground mb-2" data-testid="text-glasses-count">
                {glasses} / {goal}
              </div>
              <p className="text-muted-foreground">glasses</p>
              <div className="mt-4 bg-muted rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full bg-chart-2"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {progress.toFixed(0)}% of daily goal
              </p>
            </div>

            <div className="grid grid-cols-4 gap-3 mb-6">
              <AnimatePresence>
                {Array.from({ length: goal }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="aspect-square"
                  >
                    <div
                      className={`w-full h-full rounded-lg flex items-center justify-center transition-all duration-500 ${
                        i < glasses
                          ? "bg-chart-2 text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Droplet
                        className={`w-6 h-6 ${i < glasses ? "fill-current" : ""}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <Button
              onClick={handleLogGlass}
              size="lg"
              className="w-full"
              disabled={glasses >= goal}
              data-testid="button-log-glass"
            >
              <Plus className="w-5 h-5 mr-2" />
              Log a Glass
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Reminder Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Reminders</span>
              </div>
              <span
                className={`text-sm font-medium ${
                  settings.enabled ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {settings.enabled ? "Enabled" : "Disabled"}
              </span>
            </div>
            {settings.enabled && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Interval</span>
                  <span className="text-sm font-medium">
                    Every {settings.intervalMinutes} min
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Hours</span>
                  <span className="text-sm font-medium">
                    {settings.startTime} - {settings.endTime}
                  </span>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
