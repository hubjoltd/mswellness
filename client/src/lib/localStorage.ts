import type {
  StepData,
  WaterIntake,
  WaterReminderSettings,
  MeditationSession,
  MeditationSettings,
  UserPreferences,
} from "@shared/schema";

const STORAGE_KEYS = {
  STEPS: "ms_wellness_steps",
  WATER: "ms_wellness_water",
  WATER_SETTINGS: "ms_wellness_water_settings",
  MEDITATION_SESSIONS: "ms_wellness_meditation_sessions",
  MEDITATION_SETTINGS: "ms_wellness_meditation_settings",
  PREFERENCES: "ms_wellness_preferences",
} as const;

export const localStorageService = {
  getStepData(date: string): StepData | null {
    const data = localStorage.getItem(`${STORAGE_KEYS.STEPS}_${date}`);
    return data ? JSON.parse(data) : null;
  },

  saveStepData(date: string, stepData: StepData): void {
    localStorage.setItem(`${STORAGE_KEYS.STEPS}_${date}`, JSON.stringify(stepData));
  },

  getWaterIntake(date: string): WaterIntake | null {
    const data = localStorage.getItem(`${STORAGE_KEYS.WATER}_${date}`);
    return data ? JSON.parse(data) : null;
  },

  saveWaterIntake(date: string, waterData: WaterIntake): void {
    localStorage.setItem(`${STORAGE_KEYS.WATER}_${date}`, JSON.stringify(waterData));
  },

  getWaterSettings(): WaterReminderSettings {
    const data = localStorage.getItem(STORAGE_KEYS.WATER_SETTINGS);
    return data
      ? JSON.parse(data)
      : {
          enabled: true,
          intervalMinutes: 60,
          startTime: "08:00",
          endTime: "22:00",
        };
  },

  saveWaterSettings(settings: WaterReminderSettings): void {
    localStorage.setItem(STORAGE_KEYS.WATER_SETTINGS, JSON.stringify(settings));
  },

  getMeditationSessions(): MeditationSession[] {
    const data = localStorage.getItem(STORAGE_KEYS.MEDITATION_SESSIONS);
    return data ? JSON.parse(data) : [];
  },

  saveMeditationSession(session: MeditationSession): void {
    const sessions = this.getMeditationSessions();
    sessions.push(session);
    localStorage.setItem(STORAGE_KEYS.MEDITATION_SESSIONS, JSON.stringify(sessions));
  },

  getMeditationSettings(): MeditationSettings {
    const data = localStorage.getItem(STORAGE_KEYS.MEDITATION_SETTINGS);
    return data
      ? JSON.parse(data)
      : {
          selectedSound: "ocean",
          defaultDuration: 10,
          vibrationEnabled: true,
        };
  },

  saveMeditationSettings(settings: MeditationSettings): void {
    localStorage.setItem(STORAGE_KEYS.MEDITATION_SETTINGS, JSON.stringify(settings));
  },

  getPreferences(): UserPreferences {
    const data = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
    return data
      ? JSON.parse(data)
      : {
          stepGoal: 10000,
          waterGoal: 8,
          theme: "system",
        };
  },

  savePreferences(preferences: UserPreferences): void {
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
  },

  getTodayKey(): string {
    return new Date().toISOString().split("T")[0];
  },
};
