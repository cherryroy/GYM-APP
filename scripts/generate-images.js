const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, '../public/images');

const exercises = [
  'treadmill',
  'chest-press',
  'lat-pulldown',
  'cable-row',
  'incline-db-press',
  'lateral-raise',
  'triceps-pushdown',
  'biceps-curl',
  'leg-press',
  'rdl',
  'leg-curl',
  'leg-extension',
  'calf-raise',
  'plank',
  'dead-bug',
  'bike',
  'stretching',
  'bird-dog',
  'side-plank',
  'incline-press',
  'one-arm-row',
  'pec-deck',
  'shoulder-press',
  'face-pull',
  'hammer-curl',
  'goblet-squat',
  'hip-thrust',
  'step-up',
  'pallof-press',
  'reverse-crunch',
  'elliptical',
  'walking',
  'mobility',
  'checkin',
  'meal-prep',
  'placeholder',
];

function generatePlaceholder(name) {
  const color = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
  const svg = `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="${color}"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" fill="white" font-weight="bold">
    ${name.toUpperCase().replace(/-/g, ' ')}
  </text>
</svg>`;
  
  fs.writeFileSync(path.join(imagesDir, `${name}.svg`), svg);
  console.log(`Generated ${name}.svg`);
}

exercises.forEach(name => generatePlaceholder(name));

const iconSvg = `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#3B82F6" rx="80"/>
  <path d="M 150 250 L 200 200 L 250 250 L 200 300 Z M 262 250 L 312 200 L 362 250 L 312 300 Z M 200 200 L 312 200 M 200 300 L 312 300" stroke="white" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

fs.writeFileSync(path.join(__dirname, '../public/icon.svg'), iconSvg);
console.log('Generated icon.svg');

console.log('All placeholder images generated!');
