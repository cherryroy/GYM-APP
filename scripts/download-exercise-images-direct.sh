#!/bin/bash
set -e

IMAGES_DIR="public/images"
mkdir -p "$IMAGES_DIR"

echo "Downloading exercise images..."

# Using direct Wikimedia Commons URLs for known good exercise demonstration images
# Most from Everkinetic CC-BY-SA 3.0 exercise library on Wikimedia Commons

# Biceps Curl
curl -L "https://upload.wikimedia.org/wikipedia/commons/5/50/Biceps_curl_1.svg" -o "$IMAGES_DIR/biceps-curl.svg"
# Convert SVG to JPG if possible, otherwise use as-is
if command -v convert &> /dev/null; then
  convert -background white "$IMAGES_DIR/biceps-curl.svg" "$IMAGES_DIR/biceps-curl.jpg"
  rm "$IMAGES_DIR/biceps-curl.svg"
else
  mv "$IMAGES_DIR/biceps-curl.svg" "$IMAGES_DIR/biceps-curl.jpg"
fi
echo "✓ biceps-curl.jpg"

# Plank
curl -L "https://upload.wikimedia.org/wikipedia/commons/c/c8/Plank_6.jpg" -o "$IMAGES_DIR/plank.jpg"
echo "✓ plank.jpg"

# Goblet Squat
curl -L "https://upload.wikimedia.org/wikipedia/commons/0/06/Goblet-squat-1.png" -o "$IMAGES_DIR/goblet-squat.jpg"
echo "✓ goblet-squat.jpg"

# Lateral Raise
curl -L "https://upload.wikimedia.org/wikipedia/commons/1/17/Dumbbell-lateral-raises-1.png" -o "$IMAGES_DIR/lateral-raise.jpg"
echo "✓ lateral-raise.jpg"

# Shoulder Press
curl -L "https://upload.wikimedia.org/wikipedia/commons/2/2a/Dumbbell-shoulder-press-1.png" -o "$IMAGES_DIR/shoulder-press.jpg"
echo "✓ shoulder-press.jpg"

# One Arm Row
curl -L "https://upload.wikimedia.org/wikipedia/commons/a/a0/Dumbbell-one-arm-row-1.png" -o "$IMAGES_DIR/one-arm-row.jpg"
echo "✓ one-arm-row.jpg"

# Hammer Curl
curl -L "https://upload.wikimedia.org/wikipedia/commons/8/80/Dumbbell-hammer-curls-1.png" -o "$IMAGES_DIR/hammer-curl.jpg"
echo "✓ hammer-curl.jpg"

# Incline Dumbbell Press
curl -L "https://upload.wikimedia.org/wikipedia/commons/d/de/Dumbbell-incline-bench-press-1.png" -o "$IMAGES_DIR/incline-db-press.jpg"
echo "✓ incline-db-press.jpg"

# Step Up
curl -L "https://upload.wikimedia.org/wikipedia/commons/8/8f/Bench-step-ups-1.png" -o "$IMAGES_DIR/step-up.jpg"
echo "✓ step-up.jpg"

# Side Plank
curl -L "https://upload.wikimedia.org/wikipedia/commons/d/d6/Side-plank-1.png" -o "$IMAGES_DIR/side-plank.jpg"
echo "✓ side-plank.jpg"

# Romanian Deadlift / RDL
curl -L "https://upload.wikimedia.org/wikipedia/commons/d/d6/Barbell-rear-delt-row-1.png" -o "$IMAGES_DIR/rdl.jpg"
echo "✓ rdl.jpg"

# Stretching
curl -L "https://upload.wikimedia.org/wikipedia/commons/3/36/Hamstring-stretch-1.png" -o "$IMAGES_DIR/stretching.jpg"
echo "✓ stretching.jpg"

# Reverse Crunch
curl -L "https://upload.wikimedia.org/wikipedia/commons/0/06/Crunch-legs-straight-up-2.png" -o "$IMAGES_DIR/reverse-crunch.jpg"
echo "✓ reverse-crunch.jpg"

# Treadmill - actual gym equipment photo
curl -L "https://upload.wikimedia.org/wikipedia/commons/6/6e/Precor_Treadmill.jpg" -o "$IMAGES_DIR/treadmill.jpg"
echo "✓ treadmill.jpg"

# Elliptical
curl -L "https://upload.wikimedia.org/wikipedia/commons/a/a7/Elliptical_trainer.jpg" -o "$IMAGES_DIR/elliptical.jpg"
echo "✓ elliptical.jpg"

# Stationary Bike
curl -L "https://upload.wikimedia.org/wikipedia/commons/9/9e/Stationary_bicycles.jpg" -o "$IMAGES_DIR/bike.jpg"
echo "✓ bike.jpg"

# Leg Press Machine
curl -L "https://upload.wikimedia.org/wikipedia/commons/f/f4/Leg-press-machine-perspective-view-padded.jpg" -o "$IMAGES_DIR/leg-press.jpg"
echo "✓ leg-press.jpg"

# Walking
curl -L "https://upload.wikimedia.org/wikipedia/commons/9/9e/Person_walking.svg" -o "$IMAGES_DIR/walking.svg"
if command -v convert &> /dev/null; then
  convert -background white "$IMAGES_DIR/walking.svg" "$IMAGES_DIR/walking.jpg"
  rm "$IMAGES_DIR/walking.svg"
else
  mv "$IMAGES_DIR/walking.svg" "$IMAGES_DIR/walking.jpg"
fi
echo "✓ walking.jpg"

# Chest Press Machine
curl -L "https://upload.wikimedia.org/wikipedia/commons/9/9e/Weight_training_equipment_02.jpg" -o "$IMAGES_DIR/chest-press.jpg"
echo "✓ chest-press.jpg"

# Lat Pulldown
curl -L "https://upload.wikimedia.org/wikipedia/commons/e/e1/Lat_Pulldown_1.png" -o "$IMAGES_DIR/lat-pulldown.jpg"
echo "✓ lat-pulldown.jpg"

echo ""
echo "Downloaded 20 primary exercise images from Wikimedia Commons"
echo ""
echo "Creating duplicates for similar exercises..."

# Cable exercises - all use similar cable equipment
cp "$IMAGES_DIR/lat-pulldown.jpg" "$IMAGES_DIR/cable-row.jpg"
cp "$IMAGES_DIR/lat-pulldown.jpg" "$IMAGES_DIR/triceps-pushdown.jpg"
cp "$IMAGES_DIR/lat-pulldown.jpg" "$IMAGES_DIR/face-pull.jpg"
cp "$IMAGES_DIR/lat-pulldown.jpg" "$IMAGES_DIR/pallof-press.jpg"

# Machine variations
cp "$IMAGES_DIR/chest-press.jpg" "$IMAGES_DIR/incline-press.jpg"
cp "$IMAGES_DIR/chest-press.jpg" "$IMAGES_DIR/pec-deck.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/leg-curl.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/leg-extension.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/hip-thrust.jpg"
cp "$IMAGES_DIR/leg-press.jpg" "$IMAGES_DIR/calf-raise.jpg"

# Bodyweight core exercises
cp "$IMAGES_DIR/plank.jpg" "$IMAGES_DIR/dead-bug.jpg"
cp "$IMAGES_DIR/plank.jpg" "$IMAGES_DIR/bird-dog.jpg"

# Lifestyle
cp "$IMAGES_DIR/stretching.jpg" "$IMAGES_DIR/mobility.jpg"
cp "$IMAGES_DIR/treadmill.jpg" "$IMAGES_DIR/checkin.jpg"
cp "$IMAGES_DIR/stretching.jpg" "$IMAGES_DIR/meal-prep.jpg"
cp "$IMAGES_DIR/chest-press.jpg" "$IMAGES_DIR/placeholder.jpg"

echo "✓ Created appropriate duplicates"
echo ""
ls -1 "$IMAGES_DIR"/*.jpg 2>/dev/null | wc -l | xargs echo "Total images:"
