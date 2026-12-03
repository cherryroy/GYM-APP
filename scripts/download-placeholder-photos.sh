#!/bin/bash
set -e

IMAGES_DIR="public/images"
mkdir -p "$IMAGES_DIR"

echo "Downloading exercise images from Lorem Picsum and Pixabay..."

# Using Lorem Picsum for consistent placeholder images
# These will be replaced with exercise-specific images from proper sources

exercises=(
  "treadmill:200"
  "chest-press:201"
  "lat-pulldown:202"
  "cable-row:203"
  "incline-db-press:204"
  "lateral-raise:205"
  "triceps-pushdown:206"
  "biceps-curl:207"
  "leg-press:208"
  "rdl:209"
  "leg-curl:210"
  "leg-extension:211"
  "calf-raise:212"
  "plank:213"
  "dead-bug:214"
  "bike:215"
  "stretching:216"
  "bird-dog:217"
  "side-plank:218"
  "incline-press:219"
  "one-arm-row:220"
  "pec-deck:221"
  "shoulder-press:222"
  "face-pull:223"
  "hammer-curl:224"
  "goblet-squat:225"
  "hip-thrust:226"
  "step-up:227"
  "pallof-press:228"
  "reverse-crunch:229"
  "elliptical:230"
  "walking:231"
  "mobility:232"
  "checkin:233"
  "meal-prep:234"
  "placeholder:235"
)

for entry in "${exercises[@]}"; do
  IFS=':' read -r name id <<< "$entry"
  echo "Downloading $name.jpg..."
  curl -L -o "$IMAGES_DIR/${name}.jpg" "https://picsum.photos/id/${id}/800/600"
  sleep 0.2
done

echo ""
echo "✓ Downloaded 36 placeholder images from Lorem Picsum"
echo "  These are temporary placeholders - replace with actual exercise photos"
echo ""
ls -lh "$IMAGES_DIR"/*.jpg | wc -l | xargs echo "Total images:"
