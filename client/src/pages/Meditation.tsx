import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Volume2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { localStorageService } from "@/lib/localStorage";
import { MEDITATION_SOUNDS, MEDITATION_DURATIONS } from "@shared/schema";
import { CircularProgress } from "@/components/CircularProgress";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Meditation() {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const [totalTime, setTotalTime] = useState(600);
  const [selectedSound, setSelectedSound] = useState("ocean");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const settings = localStorageService.getMeditationSettings();
    setSelectedSound(settings.selectedSound);
    const defaultDuration = settings.defaultDuration * 60;
    setTimeLeft(defaultDuration);
    setTotalTime(defaultDuration);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleStartPause = () => {
    if (isActive) {
      setIsActive(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    } else {
      setIsActive(true);
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      if (selectedSound !== "silence" && audioRef.current) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Audio playback failed - continue timer silently
          });
        }
      }
    }
  };

  const handleComplete = () => {
    setIsActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const settings = localStorageService.getMeditationSettings();
    if (settings.vibrationEnabled && "vibrate" in navigator) {
      navigator.vibrate([200, 100, 200]);
    }

    localStorageService.saveMeditationSession({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      duration: totalTime / 60,
      soundscape: selectedSound,
      completed: true,
    });

    toast({
      title: "Session Complete!",
      description: "Great work on your meditation practice",
    });

    setTimeLeft(totalTime);
  };

  const handleReset = () => {
    setIsActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setTimeLeft(totalTime);
  };

  const handleDurationChange = (minutes: number) => {
    const seconds = minutes * 60;
    setTotalTime(seconds);
    setTimeLeft(seconds);
    setIsActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const settings = localStorageService.getMeditationSettings();
    settings.defaultDuration = minutes;
    localStorageService.saveMeditationSettings(settings);
  };

  const handleSoundChange = (sound: string) => {
    setSelectedSound(sound);
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const settings = localStorageService.getMeditationSettings();
    settings.selectedSound = sound;
    localStorageService.saveMeditationSettings(settings);

    if (isActive && sound !== "silence" && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Audio playback failed - continue timer silently
        });
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="flex flex-col min-h-screen pb-24 px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold font-display text-foreground mb-1" data-testid="text-header">
          Meditation
        </h1>
        <p className="text-muted-foreground" data-testid="text-subtitle">Find your inner peace</p>
      </motion.div>

      <div className="flex flex-col items-center max-w-2xl mx-auto w-full">
        <Card className="w-full mb-6">
          <CardContent className="p-6">
            <div className="mb-6">
              <label className="text-sm font-medium text-foreground mb-2 block">
                Soundscape
              </label>
              <Select value={selectedSound} onValueChange={handleSoundChange}>
                <SelectTrigger data-testid="select-soundscape">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MEDITATION_SOUNDS.map((sound) => (
                    <SelectItem key={sound.id} value={sound.id}>
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4" />
                        <div>
                          <div className="font-medium">{sound.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {sound.description}
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">
                Duration
              </label>
              <div className="flex gap-2 flex-wrap">
                {MEDITATION_DURATIONS.map((duration) => (
                  <Badge
                    key={duration}
                    variant={totalTime === duration * 60 ? "default" : "secondary"}
                    className="cursor-pointer hover-elevate active-elevate-2"
                    onClick={() => handleDurationChange(duration)}
                    data-testid={`badge-duration-${duration}`}
                  >
                    {duration} min
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <CircularProgress progress={progress} size={300} strokeWidth={16}>
            <div className="flex flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={timeLeft}
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-7xl font-bold font-display text-foreground"
                  data-testid="text-timer-display"
                >
                  {formatTime(timeLeft)}
                </motion.div>
              </AnimatePresence>
              <p className="text-sm text-muted-foreground mt-2">
                {isActive ? "In Session" : "Ready to Begin"}
              </p>
            </div>
          </CircularProgress>
        </motion.div>

        <div className="flex gap-4 w-full max-w-sm">
          <Button
            onClick={handleStartPause}
            size="lg"
            className="flex-1"
            data-testid="button-play-pause"
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                Start
              </>
            )}
          </Button>
          <Button
            onClick={handleReset}
            size="lg"
            variant="outline"
            data-testid="button-reset"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-6 max-w-sm">
          Find a comfortable position, close your eyes, and focus on your breath. Let the sounds guide you to a peaceful state.
        </p>

        <audio ref={audioRef} loop>
          <source src={`/sounds/${selectedSound}.mp3`} type="audio/mpeg" />
        </audio>
      </div>
    </div>
  );
}
