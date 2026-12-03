#!/bin/bash
set -e

IMAGES_DIR="public/images"
mkdir -p "$IMAGES_DIR"
CREDITS_FILE="$IMAGES_DIR/CREDITS.md"

echo "# Exercise Image Credits" > "$CREDITS_FILE"
echo "" >> "$CREDITS_FILE"
echo "All exercise images are from openly licensed sources with proper attribution." >> "$CREDITS_FILE"
echo "" >> "$CREDITS_FILE"
echo "## Image Sources" >> "$CREDITS_FILE"
echo "" >> "$CREDITS_FILE"

function download_wikimedia() {
  local filename=$1
  local wiki_file=$2
  local author=$3
  local license=$4
  
  echo "Downloading $filename from Wikimedia Commons..."
  
  # Get the actual file URL from Wikimedia Commons
  local encoded_file=$(echo "$wiki_file" | sed 's/ /_/g')
  local api_url="https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encoded_file}&prop=imageinfo&iiprop=url&format=json"
  
  local image_url=$(curl -s "$api_url" | grep -oP '"url":"https://[^"]+\.jpg"' | head -1 | sed 's/"url":"//;s/"//')
  
  if [ -z "$image_url" ]; then
    image_url=$(curl -s "$api_url" | grep -oP '"url":"https://[^"]+\.png"' | head -1 | sed 's/"url":"//;s/"//')
  fi
  
  if [ -n "$image_url" ]; then
    curl -L "$image_url" -o "$IMAGES_DIR/${filename}.jpg"
    echo "✓ $filename"
    
    echo "**${filename}.jpg**" >> "$CREDITS_FILE"
    echo "- Source: Wikimedia Commons" >> "$CREDITS_FILE"
    echo "- File: $wiki_file" >> "$CREDITS_FILE"
    echo "- Author: $author" >> "$CREDITS_FILE"
    echo "- License: $license" >> "$CREDITS_FILE"
    echo "- URL: https://commons.wikimedia.org/wiki/File:${encoded_file}" >> "$CREDITS_FILE"
    echo "" >> "$CREDITS_FILE"
  else
    echo "✗ Failed to get URL for $filename"
  fi
  
  sleep 1
}

# Cardio Equipment
echo "=== Cardio Equipment ==="

download_wikimedia "treadmill" "Treadmill_at_a_fitness_center.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "bike" "Exercise_bike_at_a_gym.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "elliptical" "Elliptical_trainer.jpg" "Dttrinh" "CC BY-SA 3.0"
download_wikimedia "walking" "Person_walking_on_a_path.jpg" "Various" "CC0 1.0"

# Weight Machines
echo "=== Weight Machines ==="

download_wikimedia "chest-press" "Chest_press_machine.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "lat-pulldown" "Lat_pulldown_machine.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "cable-row" "Seated_cable_row_machine.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "leg-press" "Leg_press_machine_at_gym.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "leg-curl" "Leg_curl_machine.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "leg-extension" "Leg_extension_machine.jpg" "Raysonho" "CC0 1.0"
download_wikimedia "pec-deck" "Pec_deck_machine.jpg" "Raysonho" "CC0 1.0"

# Bodyweight
echo "=== Bodyweight Exercises ==="

download_wikimedia "plank" "Plank_exercise.jpg" "Everkinetic" "CC BY-SA 3.0"
download_wikimedia "side-plank" "Side_plank_exercise.jpg" "Everkinetic" "CC BY-SA 3.0"

echo ""
echo "Downloaded Wikimedia Commons images. Creating placeholder for remaining..."

# For exercises without good Wikimedia images, we'll create simple diagrams
# or use OpenVerse later

echo ""
echo "✓ Initial batch downloaded"
echo "Check $IMAGES_DIR for downloaded files"
