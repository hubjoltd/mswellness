import { z } from "zod";

// Step Counter Data
export const stepDataSchema = z.object({
  date: z.string(),
  steps: z.number(),
  goal: z.number().default(10000),
  distance: z.number().optional(),
  calories: z.number().optional(),
});

export type StepData = z.infer<typeof stepDataSchema>;

// Water Reminder Data
export const waterIntakeSchema = z.object({
  date: z.string(),
  glasses: z.number(),
  goal: z.number().default(8),
  timestamps: z.array(z.string()),
});

export type WaterIntake = z.infer<typeof waterIntakeSchema>;

export const waterReminderSettingsSchema = z.object({
  enabled: z.boolean().default(true),
  intervalMinutes: z.number().default(60),
  startTime: z.string().default("08:00"),
  endTime: z.string().default("22:00"),
});

export type WaterReminderSettings = z.infer<typeof waterReminderSettingsSchema>;

// Yoga Routines (Preloaded)
export const yogaRoutineSchema = z.object({
  id: z.string(),
  title: z.string(),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  duration: z.number(),
  category: z.enum(["Flexibility", "Strength", "Relaxation"]),
  steps: z.array(z.string()),
  description: z.string(),
});

export type YogaRoutine = z.infer<typeof yogaRoutineSchema>;

// Meditation Session
export const meditationSessionSchema = z.object({
  id: z.string(),
  date: z.string(),
  duration: z.number(),
  soundscape: z.string(),
  completed: z.boolean(),
});

export type MeditationSession = z.infer<typeof meditationSessionSchema>;

export const meditationSettingsSchema = z.object({
  selectedSound: z.string().default("ocean"),
  defaultDuration: z.number().default(10),
  vibrationEnabled: z.boolean().default(true),
});

export type MeditationSettings = z.infer<typeof meditationSettingsSchema>;

// User Preferences
export const userPreferencesSchema = z.object({
  stepGoal: z.number().default(10000),
  waterGoal: z.number().default(8),
  theme: z.enum(["light", "dark", "system"]).default("system"),
});

export type UserPreferences = z.infer<typeof userPreferencesSchema>;

// Preloaded Yoga Routines Data
export const YOGA_ROUTINES: YogaRoutine[] = [
  {
    id: "morning-flow",
    title: "Morning Energy Flow",
    difficulty: "Beginner",
    duration: 15,
    category: "Flexibility",
    description: "Gentle morning sequence to wake up your body and mind",
    steps: [
      "Start in Mountain Pose (Tadasana) - Stand tall, feet hip-width apart, arms at sides",
      "Raise arms overhead on inhale, reach toward the sky",
      "Forward fold on exhale, let arms hang down",
      "Halfway lift - hands to shins, flat back",
      "Step back to Plank pose, hold for 3 breaths",
      "Lower to Cobra pose, chest lifted, shoulders back",
      "Press back to Downward Dog, hold for 5 breaths",
      "Step forward to Forward Fold",
      "Rise up to Mountain Pose with arms overhead",
      "Return to standing, hands at heart center",
    ],
  },
  {
    id: "core-strength",
    title: "Core Strength Builder",
    difficulty: "Intermediate",
    duration: 20,
    category: "Strength",
    description: "Build core stability and strength with this focused sequence",
    steps: [
      "Begin in Plank position, shoulders over wrists",
      "Hold plank for 30 seconds, engage core",
      "Transition to Side Plank on right side, hold 20 seconds",
      "Return to center plank",
      "Side plank on left side, hold 20 seconds",
      "Lower to forearm plank, hold 30 seconds",
      "Boat Pose (Navasana) - sit, lift legs and arms, hold 15 seconds",
      "Lower and repeat boat pose 3 times",
      "Bridge pose - lie on back, lift hips, hold 30 seconds",
      "Finish in Child's Pose for 1 minute",
    ],
  },
  {
    id: "evening-relaxation",
    title: "Evening Wind Down",
    difficulty: "Beginner",
    duration: 10,
    category: "Relaxation",
    description: "Calming stretches to release tension and prepare for rest",
    steps: [
      "Seated Forward Fold - sit with legs extended, fold forward gently",
      "Hold for 1 minute, breathe deeply",
      "Butterfly Pose - soles of feet together, knees out to sides",
      "Gently press knees toward ground, hold 1 minute",
      "Supine Twist - lie on back, knees to one side, hold 45 seconds each side",
      "Happy Baby - on back, hold feet, knees wide, rock gently",
      "Legs up the wall - scoot hips to wall, legs straight up, hold 2 minutes",
      "Final Savasana - lie flat, arms at sides, palms up, relax completely",
    ],
  },
  {
    id: "flexibility-boost",
    title: "Deep Flexibility Session",
    difficulty: "Advanced",
    duration: 25,
    category: "Flexibility",
    description: "Advanced stretches to improve overall flexibility and range of motion",
    steps: [
      "Wide-Legged Forward Fold - stand with legs wide, fold forward deeply",
      "Walk hands to right foot, hold 30 seconds",
      "Walk hands to left foot, hold 30 seconds",
      "Lizard Pose - lunge position, forearms to ground, hold 45 seconds each side",
      "Pigeon Pose - right leg forward bent, left leg back, fold forward, hold 1 minute",
      "Repeat Pigeon on left side",
      "Seated Straddle Fold - legs wide in V, walk hands forward",
      "Hold straddle fold for 1 minute",
      "King Pigeon - from pigeon, reach back for rear foot, hold 30 seconds each side",
      "Reclined Hand-to-Big-Toe - on back, hold leg up straight, hold 45 seconds each side",
      "Finish in Savasana for 2 minutes",
    ],
  },
  {
    id: "quick-office",
    title: "Quick Office Stretch",
    difficulty: "Beginner",
    duration: 5,
    category: "Flexibility",
    description: "Perfect for desk workers - release tension without leaving your space",
    steps: [
      "Seated Neck Rolls - slowly roll head in circles, 3 times each direction",
      "Shoulder Shrugs - lift shoulders to ears, release, repeat 10 times",
      "Seated Twist - sit tall, twist to right, hold 15 seconds, repeat left",
      "Wrist Circles - rotate wrists 10 times each direction",
      "Standing Forward Fold - stand and fold forward, let arms hang",
      "Gentle Standing Backbend - hands on lower back, arch gently",
      "Ankle Circles - lift one foot, circle ankle 10 times each direction, repeat other side",
    ],
  },
  {
    id: "power-vinyasa",
    title: "Power Vinyasa Flow",
    difficulty: "Advanced",
    duration: 30,
    category: "Strength",
    description: "Dynamic flowing sequence to build heat, strength, and endurance",
    steps: [
      "Sun Salutation A - repeat 3 times",
      "Sun Salutation B with Warrior I - repeat 3 times each side",
      "Warrior II flow - transition between Warrior I, II, and Reverse Warrior",
      "Hold Warrior III on each side for 30 seconds",
      "Side Angle Pose - deep lunge with forearm on thigh, hold 45 seconds each side",
      "Crow Pose (Bakasana) - balance on hands, knees on arms, hold 15 seconds",
      "Chaturanga to Upward Dog flow - repeat 5 times",
      "Headstand prep or full headstand - hold 30 seconds to 1 minute",
      "Shoulder stand - hold for 1 minute",
      "Fish Pose counter-pose - hold 30 seconds",
      "Final Savasana - 3 minutes",
    ],
  },
  {
    id: "gentle-restorative",
    title: "Gentle Restorative",
    difficulty: "Beginner",
    duration: 20,
    category: "Relaxation",
    description: "Deeply relaxing poses held for longer periods to restore energy",
    steps: [
      "Supported Child's Pose - use cushion or bolster, hold 3 minutes",
      "Reclined Bound Angle - lie back, feet together, knees wide, hold 4 minutes",
      "Supported Bridge - block under sacrum, hold 3 minutes",
      "Supine Twist with support - cushion between knees, hold 2 minutes each side",
      "Legs up the Wall with eye pillow - hold 5 minutes",
      "Savasana with full body support - blankets and cushions, hold 5 minutes",
    ],
  },
  {
    id: "balance-focus",
    title: "Balance & Focus Practice",
    difficulty: "Intermediate",
    duration: 18,
    category: "Strength",
    description: "Improve balance, concentration, and body awareness",
    steps: [
      "Tree Pose - right leg, hold 45 seconds, focus on steady breath",
      "Tree Pose - left leg, hold 45 seconds",
      "Eagle Pose - right leg wrapped, arms wrapped, hold 30 seconds",
      "Eagle Pose - left leg, hold 30 seconds",
      "Warrior III - right leg, hold 40 seconds",
      "Warrior III - left leg, hold 40 seconds",
      "Half Moon - right side, hold 30 seconds",
      "Half Moon - left side, hold 30 seconds",
      "Standing Split - right leg up, hold 30 seconds each side",
      "Crow Pose - hold as long as comfortable",
      "Mountain Pose with eyes closed - find center, hold 1 minute",
      "Seated meditation - 2 minutes",
    ],
  },
];

// Meditation Soundscapes
export const MEDITATION_SOUNDS = [
  { id: "ocean", name: "Ocean Waves", description: "Gentle rolling waves on the shore" },
  { id: "rain", name: "Rain", description: "Soft rainfall with distant thunder" },
  { id: "forest", name: "Forest", description: "Birds chirping in a peaceful forest" },
  { id: "wind", name: "Wind Chimes", description: "Melodic wind chimes in the breeze" },
  { id: "silence", name: "Silence", description: "Pure silence for focused meditation" },
];

// Duration Presets (in minutes)
export const MEDITATION_DURATIONS = [5, 10, 15, 20, 30];
