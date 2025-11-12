import { useEffect, useState } from "react";
import { Activity, TrendingUp, Flame, Footprints, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { localStorageService } from "@/lib/localStorage";
import { CircularProgress } from "@/components/CircularProgress";
import { motion } from "framer-motion";

export default function Steps() {
  const [steps, setSteps] = useState(0);
  const [goal, setGoal] = useState(10000);
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    const today = localStorageService.getTodayKey();
    const stepData = localStorageService.getStepData(today);
    const prefs = localStorageService.getPreferences();

    if (stepData) {
      setSteps(stepData.steps);
      setGoal(stepData.goal);
    } else {
      setGoal(prefs.stepGoal);
    }
  }, []);

  useEffect(() => {
    if (!isTracking) return;

    let lastEvent: DeviceMotionEvent | null = null;
    let stepCount = 0;
    const threshold = 12;

    const handleMotion = (event: DeviceMotionEvent) => {
      if (!lastEvent) {
        lastEvent = event;
        return;
      }

      const acc = event.accelerationIncludingGravity;
      const lastAcc = lastEvent.accelerationIncludingGravity;

      if (acc && lastAcc) {
        const deltaX = Math.abs((acc.x || 0) - (lastAcc.x || 0));
        const deltaY = Math.abs((acc.y || 0) - (lastAcc.y || 0));
        const deltaZ = Math.abs((acc.z || 0) - (lastAcc.z || 0));

        const totalDelta = deltaX + deltaY + deltaZ;

        if (totalDelta > threshold) {
          stepCount++;
          setSteps((prev) => {
            const newSteps = prev + 1;
            const today = localStorageService.getTodayKey();
            const distance = newSteps * 0.0008;
            const calories = newSteps * 0.04;

            localStorageService.saveStepData(today, {
              date: today,
              steps: newSteps,
              goal,
              distance,
              calories,
            });

            return newSteps;
          });
        }
      }

      lastEvent = event;
    };

    window.addEventListener("devicemotion", handleMotion);
    return () => window.removeEventListener("devicemotion", handleMotion);
  }, [isTracking, goal]);

  const progress = Math.min((steps / goal) * 100, 100);
  const distance = (steps * 0.0008).toFixed(2);
  const calories = (steps * 0.04).toFixed(0);

  const handleStartTracking = async () => {
    if (typeof DeviceMotionEvent !== "undefined" && "requestPermission" in DeviceMotionEvent) {
      try {
        const permission = await (DeviceMotionEvent as any).requestPermission();
        if (permission === "granted") {
          setIsTracking(true);
        }
      } catch (error) {
        console.error("Permission denied", error);
      }
    } else {
      setIsTracking(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold font-display text-foreground mb-1" data-testid="text-header">
          Step Counter
        </h1>
        <p className="text-muted-foreground" data-testid="text-subtitle">Track your daily movement</p>
      </motion.div>

      <div className="flex flex-col items-center max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <CircularProgress progress={progress} size={280} strokeWidth={16}>
            <div className="flex flex-col items-center">
              <motion.div
                key={steps}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-6xl font-bold font-display text-foreground"
                data-testid="text-current-steps"
              >
                {steps.toLocaleString()}
              </motion.div>
              <p className="text-sm text-muted-foreground mt-2">
                of {goal.toLocaleString()} steps
              </p>
            </div>
          </CircularProgress>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 w-full mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <Footprints className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-xl font-bold font-display text-foreground" data-testid="text-distance">
                {distance}
              </div>
              <p className="text-xs text-muted-foreground">km</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Zap className="w-5 h-5 text-chart-4 mx-auto mb-2" />
              <div className="text-xl font-bold font-display text-foreground" data-testid="text-calories">
                {calories}
              </div>
              <p className="text-xs text-muted-foreground">kcal</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              {progress >= 100 ? (
                <Flame className="w-5 h-5 text-primary mx-auto mb-2" />
              ) : (
                <TrendingUp className="w-5 h-5 text-primary mx-auto mb-2" />
              )}
              <div className="text-xl font-bold font-display text-foreground" data-testid="text-progress-percent">
                {progress.toFixed(0)}%
              </div>
              <p className="text-xs text-muted-foreground">complete</p>
            </CardContent>
          </Card>
        </div>

        {!isTracking ? (
          <Button
            onClick={handleStartTracking}
            size="lg"
            className="w-full max-w-sm"
            data-testid="button-start-tracking"
          >
            <Activity className="w-5 h-5 mr-2" />
            Start Tracking
          </Button>
        ) : (
          <div className="flex items-center gap-2 text-primary" data-testid="status-tracking-active">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium">Tracking Active</span>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center mt-4 max-w-sm">
          Move your device to track steps. The app uses your device's motion sensor to count steps.
        </p>
      </div>
    </div>
  );
}
