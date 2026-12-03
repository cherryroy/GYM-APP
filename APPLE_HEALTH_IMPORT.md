# Apple Health Import Feature

This app supports importing workout and health data from Apple Health via a standardized JSON format.

## Import Format: tracker-seed.json

The app accepts a JSON file with the following schema:

```json
{
  "schema": {
    "name": "gym-tracker-seed",
    "version": "1.0",
    "timezone": "America/Chicago",
    "notes": "Description of the data",
    "fields": {
      "weigh_ins": ["date", "lb", "source", "datetime_ct"],
      "waist_logs": ["date", "inches", "source", "datetime_ct"],
      "workout_history": ["date", "type", "minutes", "kcal", "source", "datetime_ct"]
    }
  },
  "exported_at": "2026-12-03 12:52:08 -0600",
  "weigh_ins": [
    {
      "date": "2022-08-14",
      "lb": 250.0,
      "source": "Cherry iPhone",
      "datetime_ct": "2022-08-14 05:42 PM CT"
    }
  ],
  "waist_logs": [
    {
      "date": "2022-08-14",
      "inches": 40.0,
      "source": "iPhone Health",
      "datetime_ct": "2022-08-14 05:42 PM CT"
    }
  ],
  "workout_history": [
    {
      "date": "2022-08-14",
      "type": "Walking",
      "minutes": 12.07,
      "kcal": 65.9,
      "source": "Charan's Apple Watch",
      "datetime_ct": "2022-08-14 08:07 PM CT"
    }
  ]
}
```

## Schema Fields

### Required Schema Fields
- `schema.name`: Must be `"gym-tracker-seed"`
- `schema.version`: Format version (currently "1.0")

### Data Arrays

**weigh_ins:**
- `date`: YYYY-MM-DD format
- `lb`: Weight in pounds
- `source`: Device/app name (optional)
- `datetime_ct`: Human-readable timestamp (optional)

**waist_logs:**
- `date`: YYYY-MM-DD format
- `inches`: Waist measurement in inches
- `source`: Device/app name (optional)
- `datetime_ct`: Human-readable timestamp (optional)

**workout_history:**
- `date`: YYYY-MM-DD format
- `type`: Workout type (Walking, Cycling, Core Training, Yoga, etc.)
- `minutes`: Duration in minutes (decimal allowed)
- `kcal`: Calories burned (optional, can be null)
- `source`: Device/app name (optional)
- `datetime_ct`: Human-readable timestamp (optional)

## How to Import

1. **In the App:**
   - Open the app
   - Go to **Settings** tab
   - Scroll to **Backup & Restore** section
   - Tap **Import Apple Health (tracker-seed.json)**
   - Select your JSON file

2. **What Gets Imported:**
   - All weigh-ins are added to your weight history
   - All waist measurements are added to your waist log
   - All workouts are converted to workout history entries
   - Each workout becomes a simple cardio/activity entry

3. **Automatic Mapping:**
   - Walking → walking.jpg
   - Cycling → bike.jpg
   - Core Training → plank.jpg
   - Yoga → stretching.jpg
   - Stair Climbing → step-up.jpg
   - Other activities → walking.jpg (default)

## Pre-Loaded Seed Data

The app comes with Charan's Apple Health data already imported:

**Historical Weigh-In:**
- Aug 14, 2022: 250.0 lbs (Apple Health - Cherry iPhone)

**Historical Workouts (28 entries, Aug 2022 - Jul 2026):**
- 25 walking sessions
- 1 cycling session
- 1 core training session
- 1 yoga session
- 1 stair climbing session

**Personal Settings:**
- Height: 5'11"
- Starting weight: (not set - configured via first-run prompt)
- Weight unit: lbs
- Measurement unit: inches

## Export from Apple Health

To create a tracker-seed.json file from Apple Health:

1. Export your Apple Health data
2. Parse the XML export
3. Convert to the JSON schema above
4. Focus on:
   - `HKQuantityTypeIdentifierBodyMass` (weight)
   - `HKQuantityTypeIdentifierWaistCircumference` (waist)
   - `HKWorkoutTypeIdentifier` (workouts)

## Notes

- The historical weigh-in (250 lbs on 2022-08-14) is imported as **historical data only**
- It does **not** set your starting weight
- Starting weight should be set via the first-run prompt or Settings
- Multiple workouts on the same day are supported
- Duplicate imports will create duplicate entries (data is not deduplicated)
- All imported data is stored locally in IndexedDB
- Use Export Data to backup everything including imported Apple Health data

## Limitations

- Only supports the tracker-seed.json schema
- Raw Apple Health XML is not supported
- Duplicate detection is not implemented
- Workout types are simplified to single activities
- Exercise details from gym workouts are not preserved

## Example Use Cases

1. **Migrate from Apple Watch tracking**
   - Export your historical walking/running data
   - Import into the app
   - Continue tracking gym workouts in the app

2. **Combine historical and gym data**
   - Keep your Apple Watch workout history
   - Add detailed gym exercise tracking
   - View everything in one place

3. **Preserve weight history**
   - Import years of weight measurements
   - See long-term trends
   - Track progress alongside workouts

---

**Last Updated:** December 3, 2026
