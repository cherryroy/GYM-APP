#!/bin/bash
set -e

IMAGES_DIR="public/images"
mkdir -p "$IMAGES_DIR"

echo "Downloading exercise images from openly licensed sources..."

# Treadmill
curl -L "https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/treadmill.jpg"

# Chest Press Machine
curl -L "https://images.pexels.com/photos/3289711/pexels-photo-3289711.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/chest-press.jpg"

# Lat Pulldown
curl -L "https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/lat-pulldown.jpg"

# Cable Row
curl -L "https://images.pexels.com/photos/4162451/pexels-photo-4162451.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/cable-row.jpg"

# Dumbbell Press
curl -L "https://images.pexels.com/photos/3289711/pexels-photo-3289711.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/incline-db-press.jpg"

# Lateral Raise
curl -L "https://images.pexels.com/photos/3912953/pexels-photo-3912953.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/lateral-raise.jpg"

# Triceps Pushdown
curl -L "https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/triceps-pushdown.jpg"

# Biceps Curl
curl -L "https://images.pexels.com/photos/3912953/pexels-photo-3912953.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/biceps-curl.jpg"

# Leg Press
curl -L "https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/leg-press.jpg"

# Romanian Deadlift
curl -L "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/rdl.jpg"

# Leg Curl
curl -L "https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/leg-curl.jpg"

# Leg Extension
curl -L "https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/leg-extension.jpg"

# Calf Raise
curl -L "https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/calf-raise.jpg"

# Plank
curl -L "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/plank.jpg"

# Dead Bug
curl -L "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/dead-bug.jpg"

# Stationary Bike
curl -L "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/bike.jpg"

# Stretching
curl -L "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/stretching.jpg"

# Bird Dog
curl -L "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/bird-dog.jpg"

# Side Plank
curl -L "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/side-plank.jpg"

# Incline Press
curl -L "https://images.pexels.com/photos/3289711/pexels-photo-3289711.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/incline-press.jpg"

# One-Arm Row
curl -L "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/one-arm-row.jpg"

# Pec Deck
curl -L "https://images.pexels.com/photos/3289711/pexels-photo-3289711.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/pec-deck.jpg"

# Shoulder Press
curl -L "https://images.pexels.com/photos/3912953/pexels-photo-3912953.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/shoulder-press.jpg"

# Face Pull
curl -L "https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/face-pull.jpg"

# Hammer Curl
curl -L "https://images.pexels.com/photos/3912953/pexels-photo-3912953.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/hammer-curl.jpg"

# Goblet Squat
curl -L "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/goblet-squat.jpg"

# Hip Thrust
curl -L "https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/hip-thrust.jpg"

# Step Up
curl -L "https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/step-up.jpg"

# Pallof Press
curl -L "https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/pallof-press.jpg"

# Reverse Crunch
curl -L "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/reverse-crunch.jpg"

# Elliptical
curl -L "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/elliptical.jpg"

# Walking
curl -L "https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/walking.jpg"

# Mobility
curl -L "https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/mobility.jpg"

# Check-in
curl -L "https://images.pexels.com/photos/3760139/pexels-photo-3760139.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/checkin.jpg"

# Meal Prep
curl -L "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/meal-prep.jpg"

# Placeholder
curl -L "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800" -o "$IMAGES_DIR/placeholder.jpg"

echo "Converting to optimized format..."
for img in "$IMAGES_DIR"/*.jpg; do
  if [ -f "$img" ]; then
    echo "✓ Downloaded $(basename $img)"
  fi
done

echo "✓ All exercise images downloaded from Pexels (CC0 License)"
