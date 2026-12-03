# EOS Gym Tracker - Quick Start Guide

## For Charan at EOS Fitness

### First-Time Setup

1. **Open on Your iPhone**
   - Visit: `http://localhost:43957` (or the deployed URL)
   - The app will prompt you to enter your starting weight and goal weight
   - You can skip this and add it later in Settings

2. **Install as an App**
   - Tap the Share button in Safari
   - Scroll down and tap "Add to Home Screen"
   - Tap "Add" in the top-right corner
   - The app now works offline and launches like a native app!

### At the Gym

#### Daily Workout Tracking

1. **Open the App**
   - Tap the EOS Gym Tracker icon on your home screen
   - The app defaults to today's workout

2. **Select Your Day**
   - Use the day picker at the top (Mon, Tue, Wed, etc.)
   - The app shows what you should do that day

3. **Track Each Exercise**
   - Large photo shows the equipment/movement
   - **Big text shows sets × reps** (e.g., "3 × 10-12")
   - Form cues are shown below the exercise name
   - Tap the **circle** next to the exercise to mark it complete
   - Or tap individual set checkboxes for more detailed tracking

4. **Log Your Weights**
   - Each set has a weight field pre-filled from last time
   - Update the actual weight you used
   - The app remembers it for next time

5. **Use the Rest Timer**
   - Tap "Start Rest Timer" button
   - Choose: 60s, 90s, 120s, or 180s
   - Timer vibrates when done
   - Use between sets (60-90s normal, 90-120s for big lifts)

6. **Track Your Progress**
   - The progress bar shows how many exercises you've completed
   - Shows "9/9" or similar at the top

### Weekly Check-In (Sunday)

1. **Go to Progress Tab**
2. **Tap "Add Weigh-In"**
3. **Enter:**
   - Your weight (in lbs)
   - Waist measurement (in inches) - optional
4. **Tap Save**
5. **View Your Charts:**
   - Weight trend over time
   - Waist measurements
   - Workout history calendar

### Customizing Your Plan

#### Adding or Removing Exercises

1. **Go to Edit Plan Tab**
2. **Tap a Day** to expand it (e.g., Monday)
3. **To Add an Exercise:**
   - Scroll to bottom of that day
   - Tap "Add Exercise"
   - Fill in name, sets, reps, target weight
   - Upload a photo (optional)
4. **To Remove an Exercise:**
   - Tap the red trash icon
5. **To Modify an Exercise:**
   - Edit the name, notes (form cues), sets, or reps directly

#### Uploading Exercise Photos

1. In Edit Plan, expand a day
2. Find the exercise
3. Tap "Change Photo"
4. Select a photo from your camera roll
5. The photo is stored locally and syncs

### Importing Apple Health Data

If you have additional Apple Watch workout data to import:

1. **Go to Settings Tab**
2. **Scroll to Backup & Restore**
3. **Tap "Import Apple Health (tracker-seed.json)"**
4. **Select your JSON file**
5. The import will add:
   - Historical weigh-ins
   - Waist measurements
   - Workout history (walking, cycling, etc.)

**Supported Workout Types:**
- Walking, Cycling, Core Training
- Yoga, Stair Climbing
- And more (see APPLE_HEALTH_IMPORT.md)

**Note:** Imported weigh-ins are historical only and don't change your starting weight.

### Backing Up Your Data

#### Export (Recommended Weekly)

1. **Go to Settings Tab**
2. **Tap "Export Data (JSON)"**
3. **A file downloads** - save it to iCloud or email it to yourself
4. This backs up:
   - Your workout plan
   - All workout history
   - All weigh-ins and measurements

#### Import (After Phone Change)

1. **Go to Settings Tab**
2. **Tap "Import Data (JSON)"**
3. **Select your backup file**
4. Everything restores exactly as it was

### Tips for Success

#### Gym Rules to Follow
- Rest 60-90s between sets (90-120s for squats, deadlifts, leg press)
- Controlled tempo: 2 seconds down, 1 second up
- Start lighter, master form first
- Keep ~2 reps in reserve (don't go to failure)
- **Increase reps before weight** (your progression preference)
- Sessions should be 60-75 minutes total
- **Stop immediately if you feel sharp pain**
- Don't double up missed days

#### Daily Workout Order
1. **Warm-up:** 5-8 min light cardio (treadmill)
2. **Weights:** 30-40 min resistance training
3. **Cardio:** 20-30 min steady-state cardio
4. **Cool-down:** 5 min stretching

#### Fat Loss Essentials
- **Calorie deficit:** 500 cal/day = 1 lb/week
- **Protein:** 0.7-1g per lb body weight
- **Water:** 8-10 glasses daily
- **Sleep:** 7-9 hours for recovery
- **Steps:** Aim for 8,000-10,000 daily

#### Progression
When you hit the **top of your rep range on all sets**:
- Example: If target is 10-12 reps and you get 12 on all sets
- **Add 2.5-5 lbs** next time
- Reset reps to the low end (10)
- Build back up to 12 reps
- This is "reps-first" progression (your preference in Settings)

### Your Weekly Schedule

- **Monday:** Upper Body A (chest, back, shoulders, arms + cardio)
- **Tuesday:** Lower Body A + Core (legs, glutes, abs + cardio)
- **Wednesday:** Cardio + Recovery (easy cardio, stretching, mobility)
- **Thursday:** Upper Body B (chest, back, shoulders, arms + cardio)
- **Friday:** Lower Body B + Core (legs, glutes, abs + cardio)
- **Saturday:** Optional light cardio + stretching
- **Sunday:** Rest (optional walk, meal prep, weekly weigh-in)

### Pre-Loaded History

Your app comes with:

**Apple Watch History (28 workouts, Aug 2022 - Jul 2026):**
- 25 walking sessions
- 1 cycling session
- 1 core training session
- 1 yoga session
- 1 stair climbing session

**Historical Weigh-In:**
- Aug 14, 2022: 250 lbs (Apple Health data)

**Recent Gym Workouts:**
- **Nov 30 (Monday):** All 9 exercises completed
- **Dec 1 (Tuesday):** 6 of 9 exercises done
- **Dec 3 (Thursday):** All 10 exercises completed

**Your Settings:**
- Height: 5'11"
- Starting weight: (configure in first-run prompt)

This shows how tracking looks over time. Your new workouts add to this history.

### Troubleshooting

#### Data Not Saving?
- The app uses IndexedDB (browser storage)
- Make sure you don't clear Safari data/history
- Export backups regularly just in case

#### App Not Working Offline?
- The first time you open the app, it needs internet to load
- After that, it caches everything for offline use
- If offline mode stops working, reload the app once with internet

#### Lost Your Data?
- If you exported a backup, use Import in Settings
- If not, the data may be unrecoverable
- **Recommendation:** Export weekly!

#### Need to Change Units?
- Go to Settings
- Change Weight Unit (lbs ↔ kg)
- Change Measurement Unit (in ↔ cm)

### Questions or Issues?

This app is fully local - your data never leaves your phone. You have complete control. If you need help:
- Check this guide
- Review the README.md file
- All settings and features are in the app tabs

---

## For Developers

See README.md for:
- Tech stack details
- Project structure
- Customization instructions
- Building and deployment

---

**Last Updated:** December 3, 2026  
**Version:** 1.0
