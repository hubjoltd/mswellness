import { useEffect, useState } from "react";
import { Activity, Droplet, Heart, Timer, TrendingUp, Flame } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { localStorageService } from "@/lib/localStorage";
import { CircularProgress } from "@/components/CircularProgress";
import { ThemeToggle } from "@/components/ThemeToggle";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Dashboard() {
  const [greeting, setGreeting] = useState("");
  const [stepData, setStepData] = useState({ steps: 0, goal: 10000 });
  const [waterData, setWaterData] = useState({ glasses: 0, goal: 8 });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");

    const today = localStorageService.getTodayKey();
    const steps = localStorageService.getStepData(today);
    const water = localStorageService.getWaterIntake(today);
    const prefs = localStorageService.getPreferences();

    setStepData({
      steps: steps?.steps || 0,
      goal: steps?.goal || prefs.stepGoal,
    });
    setWaterData({
      glasses: water?.glasses || 0,
      goal: water?.goal || prefs.waterGoal,
    });
  }, []);

  const stepProgress = Math.min((stepData.steps / stepData.goal) * 100, 100);
  const waterProgress = Math.min((waterData.glasses / waterData.goal) * 100, 100);

  return (
    <div className="flex flex-col min-h-screen pb-24 px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-start justify-between gap-4 mb-1">
          <h1 className="text-3xl font-bold font-display text-foreground" data-testid="text-greeting">
            {greeting}
          </h1>
          <ThemeToggle />
        </div>
        <p className="text-muted-foreground" data-testid="text-subtitle">Let's make today count</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Link href="/steps">
            <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-steps-summary">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Steps Today</CardTitle>
                <Activity className="w-4 h-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold font-display text-foreground" data-testid="text-step-count">
                      {stepData.steps.toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Goal: {stepData.goal.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      {stepProgress >= 100 ? (
                        <Flame className="w-4 h-4 text-primary" />
                      ) : (
                        <TrendingUp className="w-4 h-4 text-primary" />
                      )}
                      <span className="text-xs font-medium text-primary">
                        {stepProgress.toFixed(0)}% complete
                      </span>
                    </div>
                  </div>
                  <CircularProgress progress={stepProgress} size={80} strokeWidth={8}>
                    <span className="text-sm font-semibold text-primary">
                      {stepProgress.toFixed(0)}%
                    </span>
                  </CircularProgress>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Link href="/water">
            <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-water-summary">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Water Intake</CardTitle>
                <Droplet className="w-4 h-4 text-chart-2" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold font-display text-foreground" data-testid="text-water-count">
                      {waterData.glasses}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Goal: {waterData.goal} glasses
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      {waterProgress >= 100 ? (
                        <Flame className="w-4 h-4 text-chart-2" />
                      ) : (
                        <Droplet className="w-4 h-4 text-chart-2" />
                      )}
                      <span className="text-xs font-medium text-chart-2">
                        {waterProgress.toFixed(0)}% hydrated
                      </span>
                    </div>
                  </div>
                  <CircularProgress progress={waterProgress} size={80} strokeWidth={8}>
                    <span className="text-sm font-semibold text-chart-2">
                      {waterProgress.toFixed(0)}%
                    </span>
                  </CircularProgress>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Link href="/yoga">
            <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-yoga-summary">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Yoga Guide</CardTitle>
                <Heart className="w-4 h-4 text-chart-3" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-display text-foreground mb-1">
                  8 Routines
                </div>
                <p className="text-xs text-muted-foreground">
                  Flexibility, Strength & Relaxation
                </p>
                <div className="flex gap-2 mt-3">
                  <span className="text-xs px-2 py-1 bg-accent rounded-md text-accent-foreground">
                    Beginner
                  </span>
                  <span className="text-xs px-2 py-1 bg-accent rounded-md text-accent-foreground">
                    Advanced
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Link href="/meditation">
            <Card className="hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-meditation-summary">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Meditation</CardTitle>
                <Timer className="w-4 h-4 text-chart-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-display text-foreground mb-1">
                  Start Session
                </div>
                <p className="text-xs text-muted-foreground">
                  5 calming soundscapes
                </p>
                <div className="flex gap-2 mt-3">
                  <span className="text-xs px-2 py-1 bg-accent rounded-md text-accent-foreground">
                    5 min
                  </span>
                  <span className="text-xs px-2 py-1 bg-accent rounded-md text-accent-foreground">
                    10 min
                  </span>
                  <span className="text-xs px-2 py-1 bg-accent rounded-md text-accent-foreground">
                    30 min
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-8 text-center"
      >
        <Link href="/privacy-policy">
          <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-privacy-policy">
            Privacy Policy
          </span>
        </Link>
      </motion.div>
    </div>
  );
}
