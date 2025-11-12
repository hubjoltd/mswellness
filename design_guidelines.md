# MS Vitality App - Design Guidelines

## Design Approach

**Selected Framework:** Material Design 3 with wellness app aesthetics  
**Primary References:** Apple Health, Google Fit, Calm, Headspace  
**Design Philosophy:** Calming minimalism with purposeful data visualization and intuitive touch interactions

---

## Typography System

**Primary Font:** Inter (Google Fonts)  
**Secondary Font:** Manrope (for numbers/stats)

- **Hero Numbers:** 48px, Bold (step counts, timer displays)
- **Module Headers:** 24px, Semibold
- **Body Text:** 16px, Regular
- **Labels/Meta:** 14px, Medium
- **Navigation:** 12px, Medium

---

## Layout & Spacing

**Spacing Scale:** Tailwind units of 3, 4, 6, 8, 12, 16  
**Common Patterns:**
- Screen padding: px-4 py-6
- Card padding: p-6
- Section gaps: gap-8
- Bottom nav height: h-20
- Safe area considerations: pb-safe for iOS notch

**Grid System:**
- Dashboard cards: 2-column grid on larger screens
- Yoga routines: Single column with expandable cards
- Stats display: Flexible grid based on content

---

## Component Library

### Bottom Navigation Bar
**Structure:** Fixed position with 4 equal-width sections  
**Animation:** Scale and bounce on tap, color transition 0.3s ease  
**Icons:** Heroicons (outline default, solid when active)  
**Labels:** Always visible below icons  
**Indicator:** Subtle pill-shaped active state above icon

### Dashboard Cards
**Step Counter Card:**
- Circular progress ring (SVG) showing daily goal
- Large centered step count
- Small daily goal text below
- Trend indicator (up/down arrow with percentage)

**Water Reminder Card:**
- Glass icon grid (8 glasses default)
- Fill animation on tap
- Time until next reminder
- Quick action: "Log Glass" button

### Module Headers
- App name "MS Wellness" in top-left
- Module title centered
- Optional action button top-right (settings gear icon)
- Subtle bottom border or shadow

### Statistics Display
- Card-based layout with rounded corners (rounded-lg)
- Icon + Label + Value vertical stack
- Micro sparkline charts for trends
- Achievement badges (streak counters)

### Yoga Guide Cards
- Expandable accordion pattern
- Difficulty badge (Beginner/Intermediate/Advanced)
- Duration estimate
- Step-by-step instructions with numbered items
- Illustration placeholders (simple line drawings)

### Meditation Timer
- Large circular timer display (center screen)
- Play/Pause button (60px diameter, centered below timer)
- Preset duration chips (5, 10, 15, 20, 30 min)
- Sound selection dropdown
- Progress ring animation during active session

### Notification Settings Panel
- Time picker wheel for intervals
- Toggle switches for enable/disable
- Preview notification button
- Clear visual hierarchy with grouped settings

---

## Interaction Patterns

**Touch Targets:** Minimum 48px for all interactive elements  
**Feedback:** Subtle scale (0.95) on press, haptic feedback for important actions  
**Transitions:** 200-300ms ease-in-out for state changes  
**Loading States:** Skeleton screens for data-heavy views  
**Empty States:** Friendly illustrations with actionable guidance

---

## Data Visualization

**Progress Rings:** 12px stroke width, rounded caps  
**Charts:** Simple line charts for weekly trends  
**Goal Indicators:** Percentage text inside circular progress  
**Streaks:** Fire icon with count badge

---

## Animations (Minimal & Purposeful)

1. **Bottom Nav Transitions:** Icon scale + position shift (0.3s)
2. **Step Counter:** Number count-up animation on app open
3. **Timer Countdown:** Smooth numerical updates with ring progress
4. **Water Glass Fill:** Quick fill animation (0.5s) on tap
5. **Card Expansion:** Smooth height transition for yoga guide

---

## Images

**No hero images required** - This is a utility app focused on functionality.

**Icon Assets:**
- Use Heroicons for all UI icons via CDN
- Custom wellness illustrations for empty states (<!-- CUSTOM ILLUSTRATION: meditation pose -->, <!-- CUSTOM ILLUSTRATION: water glass -->, etc.)
- Simple line-art style for yoga pose references

---

## Accessibility

- High contrast text ratios maintained throughout
- Touch targets meet 48px minimum
- Clear focus states for keyboard navigation
- Screen reader labels for all interactive elements
- Reduced motion support for users with vestibular disorders

---

## Module-Specific Layouts

**Dashboard (Home):**
- Welcome header with time-based greeting
- 2x2 grid of module summary cards
- Quick action floating button (bottom-right, above nav)

**Step Counter:**
- Full-screen circular progress (center)
- Daily stats below (distance, calories estimate)
- Weekly bar chart
- Achievement badges row

**Water Reminder:**
- Glass grid visualization (top)
- Today's intake progress
- Reminder schedule list
- Settings access

**Yoga Guide:**
- Search/filter bar
- Category chips (Flexibility, Strength, Relaxation)
- Scrollable routine cards
- Expandable detailed view

**Meditation Timer:**
- Centered timer display
- Sound selection above timer
- Duration presets below
- Session history cards (scrollable)