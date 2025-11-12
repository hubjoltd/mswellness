# MS Wellness - Offline Wellness Companion

## Overview
MS Wellness is a fully offline, privacy-focused wellness application that helps users track their health and wellness goals without requiring internet connectivity or data collection. The app features step counting, water intake reminders, yoga guides, and meditation timers.

## Project Status
**Current Phase:** Frontend Complete - All components and pages built with exceptional visual polish
**Last Updated:** November 12, 2025

## Architecture

### Tech Stack
- **Frontend:** React + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn/ui components
- **Animations:** Framer Motion
- **State Management:** React Hooks + LocalStorage
- **Routing:** Wouter
- **Fonts:** Inter (primary), Manrope (display/numbers)

### Design System
**Color Palette:**
- Primary: Calming emerald green (142° 76% 36%)
- Charts: Emerald, Cyan, Purple, Amber, Orange
- Theme: Supports light/dark mode with system preference detection

**Typography:**
- Primary: Inter for body text
- Display: Manrope for hero numbers and headings
- Spacing: 3, 4, 6, 8, 12, 16 (Tailwind units)

## Features

### 1. Dashboard (/)
- Time-based greeting (morning/afternoon/evening)
- Light/dark theme toggle button in header
- Summary cards for all modules with real-time progress
- Circular progress indicators for steps and water
- Quick navigation to all features

### 2. Step Counter (/steps)
- Real-time step tracking using device motion sensors
- Circular progress visualization (280px diameter)
- Distance and calorie estimation
- Daily goal tracking (default: 10,000 steps)
- Stores data in localStorage by date

### 3. Water Reminder (/water)
- Visual glass grid (8 glasses default)
- One-tap logging with fill animation
- Customizable reminder settings:
  - Interval (minutes)
  - Active hours (start/end time)
  - Enable/disable notifications
- Progress bar and percentage tracking

### 4. Yoga Guide (/yoga)
- 8 preloaded yoga routines
- Categories: Flexibility, Strength, Relaxation
- Difficulty levels: Beginner, Intermediate, Advanced
- Searchable and filterable
- Accordion-style expandable cards
- Step-by-step instructions for each routine

### 5. Meditation Timer (/meditation)
- Large circular countdown timer (300px)
- 5 soundscape options:
  - Ocean Waves
  - Rain
  - Forest
  - Wind Chimes
  - Silence
- Duration presets: 5, 10, 15, 20, 30 minutes
- Play/Pause/Reset controls
- Vibration alerts on completion
- Session history tracking

### 6. Animated Bottom Navigation
- Fixed bottom bar with 5 navigation items
- Smooth scale and position animations on selection
- Active indicator pill above selected icon
- Icons from lucide-react
- 300ms transition duration

## Data Storage (LocalStorage)

### Keys Structure
- `ms_wellness_steps_{date}` - Step data per day
- `ms_wellness_water_{date}` - Water intake per day
- `ms_wellness_water_settings` - Reminder preferences
- `ms_wellness_meditation_sessions` - Session history
- `ms_wellness_meditation_settings` - Sound/duration preferences
- `ms_wellness_preferences` - User goals and theme

### Data Models
All schemas defined in `shared/schema.ts`:
- StepData: steps, goal, distance, calories
- WaterIntake: glasses, goal, timestamps
- WaterReminderSettings: enabled, interval, start/end time
- MeditationSession: duration, soundscape, completion status
- MeditationSettings: selected sound, default duration, vibration
- UserPreferences: step goal, water goal, theme

## File Structure

```
client/src/
├── components/
│   ├── ui/                    # shadcn components
│   ├── BottomNav.tsx          # Animated bottom navigation
│   ├── CircularProgress.tsx   # Reusable progress ring
│   └── ThemeToggle.tsx        # Light/dark mode toggle
├── hooks/
│   ├── use-theme.tsx          # Dark mode management
│   ├── use-toast.ts           # Toast notifications
│   └── use-mobile.tsx         # Mobile detection
├── lib/
│   ├── localStorage.ts        # Storage service layer
│   ├── queryClient.ts         # TanStack Query config
│   └── utils.ts               # Utility functions
├── pages/
│   ├── Dashboard.tsx          # Home/overview page
│   ├── Steps.tsx              # Step counter page
│   ├── Water.tsx              # Water tracker page
│   ├── Yoga.tsx               # Yoga guide page
│   ├── Meditation.tsx         # Meditation timer page
│   └── not-found.tsx          # 404 page
├── App.tsx                    # Main app with routing
├── main.tsx                   # Entry point
└── index.css                  # Global styles + theme tokens

shared/
└── schema.ts                  # TypeScript schemas + preloaded data

design_guidelines.md           # Design system documentation
```

## Key Features

### Offline Functionality
- All features work without internet
- No API calls or server dependencies
- LocalStorage for data persistence
- Service Worker ready for PWA

### Privacy & Security
- No data collection or tracking
- No user accounts or authentication
- All data stored locally on device
- No third-party analytics

### Accessibility
- Minimum 48px touch targets
- High contrast color ratios
- Keyboard navigation support
- Screen reader labels on all interactive elements
- Reduced motion support

### Responsive Design
- Mobile-first approach
- Max-width containers (2xl: 672px)
- Grid layouts adapt to screen size
- Bottom navigation with safe area support

## Motion Sensor API

The step counter uses the DeviceMotion API:
- Listens for `devicemotion` events
- Calculates delta changes in acceleration
- Threshold-based step detection
- Permission request on iOS Safari
- Graceful fallback if unavailable

## Animations

### Framer Motion Usage
1. **Bottom Nav:** Scale, Y-position, layout animations
2. **Page Transitions:** Fade-in, slide-up effects
3. **Progress Rings:** Stroke offset animations
4. **Water Glasses:** Fill animations on tap
5. **Timer Display:** Number transition effects

### Performance
- GPU-accelerated transforms
- RequestAnimationFrame for smooth 60fps
- Reduced motion media query support
- Optimized re-renders with React.memo where needed

## Browser APIs Used

- **LocalStorage:** Data persistence
- **DeviceMotion:** Step counting
- **Notification:** Water reminders
- **Vibration:** Meditation completion alerts
- **matchMedia:** Dark mode detection
- **Audio:** Meditation soundscapes

## User Preferences

Users can customize:
- Step goal (default: 10,000)
- Water goal (default: 8 glasses)
- Theme (light/dark/system)
- Meditation duration
- Meditation soundscape
- Water reminder interval
- Water reminder active hours

## Performance Optimizations

- Lazy loading for route components
- Memoized calculations
- Debounced search inputs
- Optimized SVG progress rings
- Minimal re-renders with proper keys
- LocalStorage batched writes

## Future Enhancements (Next Phase)
- Weekly and monthly analytics
- Progress charts and trends
- Achievement badges system
- Data export functionality
- More yoga routines
- Additional meditation soundscapes
- Workout streak tracking
- Custom goal setting UI

## Known Limitations

- Step counter requires device motion sensor (iOS requires user permission)
- Audio files are placeholders - actual meditation sounds need real audio files
- Water reminder notifications only work while app tab is open (no background notifications)
  - True background notifications would require:
    - Periodic Background Sync API (experimental/limited browser support)
    - Push notification server infrastructure
    - Or native app implementation
- Notifications require user permission grant
- Service worker configured for offline caching but periodic background sync not implemented

## Development Notes

- Uses fullstack_js template structure
- Backend minimal (just serves static files)
- No database - all client-side storage
- Design follows Material Design 3 principles
- Inspired by Apple Health, Google Fit, Calm, Headspace
