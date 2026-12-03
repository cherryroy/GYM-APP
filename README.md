# EOS Gym Tracker

A mobile-first Progressive Web App (PWA) for tracking gym workouts and weight loss progress at EOS Fitness.

## Features

### Core Functionality
- **Fully Customizable Workout Plan**: In-app editor to add, remove, and reorder exercises, sets, reps, weights, and form cues
- **Persistent Local Storage**: All data stored in IndexedDB with Export/Import JSON backup
- **Daily Workout Tracking**: Day picker (Mon-Sun), exercise check-offs, weight/rep logging
- **Progress Monitoring**: Weight and waist trend charts, exercise progression tracking, workout history calendar
- **Offline Support**: Full PWA with offline capabilities

### Weight Loss Features
- Weekly weigh-in and waist measurement logging
- Progress tracking toward goal weight
- Progression suggestions (reps-first or weight-first)
- Daily step goal tracking
- Fat-loss nutrition tips
- Rest timer (60s, 90s, 120s, 180s presets)

### Smart Defaults
- Pre-configured 7-day workout plan optimized for fat loss
- Exercise photos with form cues
- Gym rules and session guidelines built-in
- Rep ranges and target weights pre-filled

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Production Build

This app is configured for static export:

```bash
npm run build
```

The static site is generated in the `out/` directory and can be deployed to any static hosting service.

See [DEPLOY.md](DEPLOY.md) for one-step deployment instructions.

## Usage

### Mobile Installation
1. Open the app in a mobile browser (Safari on iOS, Chrome on Android)
2. Tap "Share" (iOS) or the menu (Android)
3. Select "Add to Home Screen"
4. The app will now work offline and launch like a native app

### Daily Workout
1. Open the app at the gym
2. Select today's day (defaults to current day)
3. Check off exercises and sets as you complete them
4. Update weights used for each set
5. Use the rest timer between sets

### Customizing Your Plan
1. Navigate to "Edit Plan"
2. Expand any day to see exercises
3. Add, remove, or modify exercises
4. Upload custom exercise photos
5. Save changes

### Tracking Progress
1. Navigate to "Progress"
2. Add weekly weigh-ins and waist measurements
3. View charts showing your trends
4. Review workout history calendar

### Export/Import Data
1. Navigate to "Settings"
2. Export data to JSON for backup
3. Import previously exported data to restore

### Import Apple Health Data
1. Navigate to "Settings"
2. Tap "Import Apple Health (tracker-seed.json)"
3. Select your tracker-seed.json file
4. Historical workouts and weigh-ins are imported

See [APPLE_HEALTH_IMPORT.md](APPLE_HEALTH_IMPORT.md) for the import schema and instructions.

## Default Workout Plan

**Monday - Upper Body A**
- Chest press, lat pulldown, cable row, incline dumbbell press, lateral raises, triceps, biceps, cardio

**Tuesday - Lower Body A + Core**
- Leg press, Romanian deadlift, leg curl, leg extension, calf raises, plank, dead bug, cardio

**Wednesday - Cardio + Recovery**
- Incline treadmill walk or bike, mobility/stretching, optional core

**Thursday - Upper Body B**
- Incline press, lat pulldown, one-arm row, pec deck, shoulder press, face pulls, hammer curls, triceps, cardio

**Friday - Lower Body B + Core**
- Goblet/hack squat, hip thrust, leg curl, step-ups/lunges, calf raises, Pallof press, reverse crunch, cardio

**Saturday - Optional**
- Light cardio walk, stretching, mobility

**Sunday - Rest**
- Optional easy walk, meal prep, weekly check-in

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Storage**: IndexedDB (via idb)
- **PWA**: next-pwa

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with PWA config
│   ├── page.tsx             # Main app with navigation
│   └── globals.css          # Global styles
├── components/
│   ├── DayView.tsx          # Daily workout tracker
│   ├── ProgressView.tsx     # Progress charts and history
│   ├── EditorView.tsx       # Workout plan editor
│   ├── SettingsView.tsx     # Settings and backup
│   ├── FirstRunDialog.tsx   # Initial setup dialog
│   └── RestTimer.tsx        # Countdown timer
├── lib/
│   ├── types.ts             # TypeScript type definitions
│   ├── db.ts                # IndexedDB utilities
│   └── defaultPlan.ts       # Default workout plan and history
└── public/
    ├── manifest.json        # PWA manifest
    └── images/              # Exercise photos
```

## Data Model

All data is stored locally in IndexedDB:
- **Workout Plan**: Exercise days, sets, reps, weights, photos
- **History**: Per-workout completion records
- **Weigh-Ins**: Weight and waist measurements over time
- **Settings**: Personal goals, units, preferences, height

### Pre-Loaded Seed Data

The app comes with Charan's historical data:
- **28 Apple Watch workouts** (Aug 2022 - Jul 2026): walking, cycling, core training
- **1 historical weigh-in**: 250 lbs on Aug 14, 2022
- **Height**: 5'11"
- Starting weight configured via first-run prompt

## Customization

### Exercise Images

The app includes 36 real photos from Lorem Picsum (sourced from Unsplash under the Unsplash License). See `public/images/CREDITS.md` for details.

**To replace with exercise-specific photos:**

#### Via the App Editor:
1. Open the app
2. Go to "Edit Plan"
3. Expand any day
4. Select an exercise
5. Tap "Change Photo"
6. Upload your own image

#### By Replacing Files:
1. Download properly licensed exercise photos from:
   - Wikimedia Commons (https://commons.wikimedia.org)
   - Pexels (https://pexels.com)
   - Unsplash (https://unsplash.com)
2. Resize to 800x600 pixels
3. Replace files in `public/images/`
4. Update `public/images/CREDITS.md` with attribution

### Modifying the Default Plan
Edit `lib/defaultPlan.ts` to change the seed workout plan.

## Browser Support

- Chrome/Edge 90+
- Safari 14+
- Firefox 88+
- Mobile browsers with PWA support

## License

This project is provided as-is for personal use.

## Credits

Exercise placeholder images are auto-generated SVGs. See `public/images/CREDITS.md` for details.
