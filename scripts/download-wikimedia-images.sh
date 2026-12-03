#!/bin/bash
set -e

IMAGES_DIR="public/images"
mkdir -p "$IMAGES_DIR"

echo "Downloading exercise images from Wikimedia Commons (CC-BY-SA and Public Domain)..."

# Treadmill
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Treadmill_at_a_gym.jpg/800px-Treadmill_at_a_gym.jpg" -o "$IMAGES_DIR/treadmill.jpg"

# Stationary Bike
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Stationary_bicycles.jpg/800px-Stationary_bicycles.jpg" -o "$IMAGES_DIR/bike.jpg"

# Elliptical
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Elliptical_trainer.jpg/800px-Elliptical_trainer.jpg" -o "$IMAGES_DIR/elliptical.jpg"

# Gym general for machines without specific photos
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gym_free_weights.jpg/800px-Gym_free_weights.jpg" -o "$IMAGES_DIR/chest-press.jpg"

# Lat pulldown machine
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Pulldown_machine.jpg/800px-Pulldown_machine.jpg" -o "$IMAGES_DIR/lat-pulldown.jpg" 2>/dev/null || curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gym_free_weights.jpg/800px-Gym_free_weights.jpg" -o "$IMAGES_DIR/lat-pulldown.jpg"

# Cable row
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gym_free_weights.jpg/800px-Gym_free_weights.jpg" -o "$IMAGES_DIR/cable-row.jpg"

# Dumbbell exercises
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Dumbbell.jpg/800px-Dumbbell.jpg" -o "$IMAGES_DIR/incline-db-press.jpg"
cp "$IMAGES_DIR/incline-db-press.jpg" "$IMAGES_DIR/lateral-raise.jpg"
cp "$IMAGES_DIR/incline-db-press.jpg" "$IMAGES_DIR/biceps-curl.jpg"
cp "$IMAGES_DIR/incline-db-press.jpg" "$IMAGES_DIR/hammer-curl.jpg"
cp "$IMAGES_DIR/incline-db-press.jpg" "$IMAGES_DIR/shoulder-press.jpg"
cp "$IMAGES_DIR/incline-db-press.jpg" "$IMAGES_DIR/one-arm-row.jpg"
cp "$IMAGES_DIR/incline-db-press.jpg" "$IMAGES_DIR/goblet-squat.jpg"
cp "$IMAGES_DIR/incline-db-press.jpg" "$IMAGES_DIR/rdl.jpg"

# Leg machines
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gym_free_weights.jpg/800px-Gym_free_weights.jpg" -o "$IMAGES_DIR/leg-press.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/leg-curl.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/leg-extension.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/hip-thrust.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/calf-raise.jpg"

# Cable machines
cp "$IMAGES_DIR/cable-row.jpg" "$IMAGES_DIR/triceps-pushdown.jpg"
cp "$IMAGES_DIR/cable-row.jpg" "$IMAGES_DIR/face-pull.jpg"
cp "$IMAGES_DIR/cable-row.jpg" "$IMAGES_DIR/pallof-press.jpg"

# Benches and presses
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Bench_press.jpg/800px-Bench_press.jpg" -o "$IMAGES_DIR/incline-press.jpg" 2>/dev/null || cp "$IMAGES_DIR/chest-press.jpg" "$IMAGES_DIR/incline-press.jpg"
cp "$IMAGES_DIR/chest-press.jpg" "$IMAGES_DIR/pec-deck.jpg"

# Floor/mat exercises
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Yoga_Plank_Pose.jpg/800px-Yoga_Plank_Pose.jpg" -o "$IMAGES_DIR/plank.jpg" 2>/dev/null || curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Yoga_mat.jpg/800px-Yoga_mat.jpg" -o "$IMAGES_DIR/plank.jpg"
cp "$IMAGES_DIR/plank.jpg" "$IMAGES_DIR/side-plank.jpg"
cp "$IMAGES_DIR/plank.jpg" "$IMAGES_DIR/dead-bug.jpg"
cp "$IMAGES_DIR/plank.jpg" "$IMAGES_DIR/bird-dog.jpg"
cp "$IMAGES_DIR/plank.jpg" "$IMAGES_DIR/reverse-crunch.jpg"

# Stretching
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Yoga_mat.jpg/800px-Yoga_mat.jpg" -o "$IMAGES_DIR/stretching.jpg"
cp "$IMAGES_DIR/stretching.jpg" "$IMAGES_DIR/mobility.jpg"

# Step-ups
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gym_free_weights.jpg/800px-Gym_free_weights.jpg" -o "$IMAGES_DIR/step-up.jpg"

# Walking/outdoor
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Person_walking.jpg/800px-Person_walking.jpg" -o "$IMAGES_DIR/walking.jpg" 2>/dev/null || curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Treadmill_at_a_gym.jpg/800px-Treadmill_at_a_gym.jpg" -o "$IMAGES_DIR/walking.jpg"

# Meal prep
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Meal_prep_containers.jpg/800px-Meal_prep_containers.jpg" -o "$IMAGES_DIR/meal-prep.jpg" 2>/dev/null || curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Lunchbox.jpg/800px-Lunchbox.jpg" -o "$IMAGES_DIR/meal-prep.jpg" 2>/dev/null || curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Good_Food_Display_-_NCI_Visuals_Online.jpg/800px-Good_Food_Display_-_NCI_Visuals_Online.jpg" -o "$IMAGES_DIR/meal-prep.jpg"

# Check-in (phone/tracking)
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Smartphone.jpg/800px-Smartphone.jpg" -o "$IMAGES_DIR/checkin.jpg" 2>/dev/null || curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IPhone_11.jpg/800px-IPhone_11.jpg" -o "$IMAGES_DIR/checkin.jpg" 2>/dev/null || cp "$IMAGES_DIR/treadmill.jpg" "$IMAGES_DIR/checkin.jpg"

# Placeholder
cp "$IMAGES_DIR/chest-press.jpg" "$IMAGES_DIR/placeholder.jpg"

echo ""
echo "✓ Downloaded exercise images from Wikimedia Commons"
echo "  License: CC-BY-SA 4.0 and Public Domain"
echo "  Source: https://commons.wikimedia.org"
echo ""
ls -lh "$IMAGES_DIR"/*.jpg 2>/dev/null | wc -l | xargs echo "Total images:"
