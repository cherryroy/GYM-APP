#!/bin/bash
set -e

IMAGES_DIR="public/images"
mkdir -p "$IMAGES_DIR"

echo "Downloading openly licensed exercise images..."

# Using Unsplash source URLs (Unsplash License - free to use)
# Each URL is a direct link to a photo related to the exercise

# Cardio Equipment
curl -L -o "$IMAGES_DIR/treadmill.jpg" "https://source.unsplash.com/800x600/?treadmill,gym"
sleep 1
curl -L -o "$IMAGES_DIR/bike.jpg" "https://source.unsplash.com/800x600/?stationary-bike,gym"
sleep 1
curl -L -o "$IMAGES_DIR/elliptical.jpg" "https://source.unsplash.com/800x600/?elliptical,gym"
sleep 1
curl -L -o "$IMAGES_DIR/walking.jpg" "https://source.unsplash.com/800x600/?walking,fitness"
sleep 1

# Machines
curl -L -o "$IMAGES_DIR/chest-press.jpg" "https://source.unsplash.com/800x600/?chest-press,machine"
sleep 1
curl -L -o "$IMAGES_DIR/lat-pulldown.jpg" "https://source.unsplash.com/800x600/?lat-pulldown,gym"
sleep 1
curl -L -o "$IMAGES_DIR/cable-row.jpg" "https://source.unsplash.com/800x600/?cable-row,gym"
sleep 1
curl -L -o "$IMAGES_DIR/leg-press.jpg" "https://source.unsplash.com/800x600/?leg-press,machine"
sleep 1
curl -L -o "$IMAGES_DIR/leg-curl.jpg" "https://source.unsplash.com/800x600/?leg-curl,machine"
sleep 1
curl -L -o "$IMAGES_DIR/leg-extension.jpg" "https://source.unsplash.com/800x600/?leg-extension,gym"
sleep 1
curl -L -o "$IMAGES_DIR/pec-deck.jpg" "https://source.unsplash.com/800x600/?pec-deck,machine"
sleep 1

# Free weights
curl -L -o "$IMAGES_DIR/incline-db-press.jpg" "https://source.unsplash.com/800x600/?dumbbell-press,gym"
sleep 1
curl -L -o "$IMAGES_DIR/incline-press.jpg" "https://source.unsplash.com/800x600/?incline-bench,gym"
sleep 1
curl -L -o "$IMAGES_DIR/lateral-raise.jpg" "https://source.unsplash.com/800x600/?lateral-raise,dumbbell"
sleep 1
curl -L -o "$IMAGES_DIR/shoulder-press.jpg" "https://source.unsplash.com/800x600/?shoulder-press,dumbbell"
sleep 1
curl -L -o "$IMAGES_DIR/biceps-curl.jpg" "https://source.unsplash.com/800x600/?bicep-curl,dumbbell"
sleep 1
curl -L -o "$IMAGES_DIR/hammer-curl.jpg" "https://source.unsplash.com/800x600/?hammer-curl,dumbbell"
sleep 1
curl -L -o "$IMAGES_DIR/one-arm-row.jpg" "https://source.unsplash.com/800x600/?dumbbell-row,gym"
sleep 1
curl -L -o "$IMAGES_DIR/goblet-squat.jpg" "https://source.unsplash.com/800x600/?goblet-squat,dumbbell"
sleep 1
curl -L -o "$IMAGES_DIR/rdl.jpg" "https://source.unsplash.com/800x600/?romanian-deadlift,gym"
sleep 1

# Cable exercises
curl -L -o "$IMAGES_DIR/triceps-pushdown.jpg" "https://source.unsplash.com/800x600/?tricep-pushdown,cable"
sleep 1
curl -L -o "$IMAGES_DIR/face-pull.jpg" "https://source.unsplash.com/800x600/?face-pull,cable"
sleep 1
curl -L -o "$IMAGES_DIR/pallof-press.jpg" "https://source.unsplash.com/800x600/?cable-press,core"
sleep 1

# Bodyweight / Floor
curl -L -o "$IMAGES_DIR/plank.jpg" "https://source.unsplash.com/800x600/?plank,exercise"
sleep 1
curl -L -o "$IMAGES_DIR/side-plank.jpg" "https://source.unsplash.com/800x600/?side-plank,core"
sleep 1
curl -L -o "$IMAGES_DIR/dead-bug.jpg" "https://source.unsplash.com/800x600/?core-exercise,fitness"
sleep 1
curl -L -o "$IMAGES_DIR/bird-dog.jpg" "https://source.unsplash.com/800x600/?yoga-exercise,balance"
sleep 1
curl -L -o "$IMAGES_DIR/reverse-crunch.jpg" "https://source.unsplash.com/800x600/?ab-exercise,crunch"
sleep 1
curl -L -o "$IMAGES_DIR/stretching.jpg" "https://source.unsplash.com/800x600/?stretching,flexibility"
sleep 1
curl -L -o "$IMAGES_DIR/mobility.jpg" "https://source.unsplash.com/800x600/?mobility,stretching"
sleep 1

# Other exercises
curl -L -o "$IMAGES_DIR/hip-thrust.jpg" "https://source.unsplash.com/800x600/?hip-thrust,gym"
sleep 1
curl -L -o "$IMAGES_DIR/step-up.jpg" "https://source.unsplash.com/800x600/?step-up,exercise"
sleep 1
curl -L -o "$IMAGES_DIR/calf-raise.jpg" "https://source.unsplash.com/800x600/?calf-raise,legs"
sleep 1

# Lifestyle
curl -L -o "$IMAGES_DIR/meal-prep.jpg" "https://source.unsplash.com/800x600/?meal-prep,healthy"
sleep 1
curl -L -o "$IMAGES_DIR/checkin.jpg" "https://source.unsplash.com/800x600/?fitness-tracking,phone"
sleep 1
curl -L -o "$IMAGES_DIR/placeholder.jpg" "https://source.unsplash.com/800x600/?gym,fitness"
sleep 1

echo ""
echo "✓ Downloaded 36 exercise images from Unsplash (Unsplash License)"
echo "  Source: https://unsplash.com - Free to use under Unsplash License"
echo ""
ls -lh "$IMAGES_DIR"/*.jpg | wc -l | xargs echo "Total images:"
