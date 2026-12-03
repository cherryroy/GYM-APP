const fs = require('fs');
const path = require('path');

const IMAGES_DIR = 'public/images';

// Accurate SVG diagrams showing figures performing the actual movements

const exercises = {
  'face-pull': `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect fill="#f4f4f4" width="800" height="600"/>
    <text x="400" y="40" font-family="Arial, sans-serif" font-size="24" fill="#333" text-anchor="middle" font-weight="bold">Face Pull (Cable)</text>
    
    <!-- Cable machine -->
    <rect x="100" y="100" width="40" height="400" fill="#444" stroke="#222" stroke-width="3"/>
    <circle cx="120" cy="300" r="30" fill="#666" stroke="#333" stroke-width="3"/>
    <line x1="150" y1="300" x2="450" y2="300" stroke="#999" stroke-width="4"/>
    
    <!-- Rope attachment -->
    <line x1="450" y1="285" x2="480" y2="270" stroke="#888" stroke-width="8" stroke-linecap="round"/>
    <line x1="450" y1="315" x2="480" y2="330" stroke="#888" stroke-width="8" stroke-linecap="round"/>
    
    <!-- Figure -->
    <circle cx="550" cy="250" r="35" fill="#ffb380"/>
    <ellipse cx="550" cy="330" rx="45" ry="60" fill="#6c8ebf"/>
    
    <!-- Arms pulling rope toward face -->
    <line x1="550" y1="295" x2="480" y2="270" stroke="#ffb380" stroke-width="18" stroke-linecap="round"/>
    <line x1="550" y1="295" x2="480" y2="330" stroke="#ffb380" stroke-width="18" stroke-linecap="round"/>
    
    <!-- Legs -->
    <line x1="535" y1="385" x2="520" y2="480" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    <line x1="565" y1="385" x2="580" y2="480" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    
    <!-- Arrows showing movement -->
    <path d="M 450 240 L 520 240 L 510 230 M 520 240 L 510 250" stroke="#ff6b6b" stroke-width="3" fill="none"/>
    
    <text x="400" y="540" font-family="Arial" font-size="16" fill="#666" text-anchor="middle">Pull rope toward face, elbows out</text>
  </svg>`,

  'triceps-pushdown': `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect fill="#f4f4f4" width="800" height="600"/>
    <text x="400" y="40" font-family="Arial, sans-serif" font-size="24" fill="#333" text-anchor="middle" font-weight="bold">Triceps Pushdown (Cable)</text>
    
    <!-- Cable machine tower -->
    <rect x="150" y="80" width="40" height="420" fill="#444" stroke="#222" stroke-width="3"/>
    <circle cx="170" cy="120" r="30" fill="#666" stroke="#333" stroke-width="3"/>
    <line x1="170" y1="150" x2="170" y2="280" stroke="#999" stroke-width="4"/>
    
    <!-- Straight bar attachment -->
    <rect x="120" y="280" width="100" height="15" rx="7" fill="#888" stroke="#666" stroke-width="2"/>
    
    <!-- Figure standing -->
    <circle cx="300" cy="210" r="35" fill="#ffb380"/>
    <ellipse cx="300" cy="310" rx="45" ry="65" fill="#6c8ebf"/>
    
    <!-- Arms - upper arms vertical, forearms extending down -->
    <line x1="275" y1="260" x2="275" y2="320" stroke="#ffb380" stroke-width="16" stroke-linecap="round"/>
    <line x1="325" y1="260" x2="325" y2="320" stroke="#ffb380" stroke-width="16" stroke-linecap="round"/>
    <line x1="275" y1="320" x2="220" y2="280" stroke="#ffb380" stroke-width="14" stroke-linecap="round"/>
    <line x1="325" y1="320" x2="180" y2="280" stroke="#ffb380" stroke-width="14" stroke-linecap="round"/>
    
    <!-- Legs -->
    <line x1="285" y1="370" x2="275" y2="470" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    <line x1="315" y1="370" x2="325" y2="470" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    
    <!-- Arrow showing downward push -->
    <path d="M 240 350 L 240 400 L 230 390 M 240 400 L 250 390" stroke="#ff6b6b" stroke-width="3" fill="none"/>
    
    <text x="400" y="540" font-family="Arial" font-size="16" fill="#666" text-anchor="middle">Push bar down, keep elbows tucked</text>
  </svg>`,

  'pallof-press': `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect fill="#f4f4f4" width="800" height="600"/>
    <text x="400" y="40" font-family="Arial, sans-serif" font-size="24" fill="#333" text-anchor="middle" font-weight="bold">Pallof Press (Cable)</text>
    
    <!-- Cable machine on left side -->
    <rect x="80" y="150" width="40" height="300" fill="#444" stroke="#222" stroke-width="3"/>
    <circle cx="100" cy="300" r="30" fill="#666" stroke="#333" stroke-width="3"/>
    <line x1="130" y1="300" x2="320" y2="300" stroke="#999" stroke-width="4"/>
    
    <!-- Handle -->
    <rect x="310" y="290" width="30" height="20" rx="5" fill="#888"/>
    
    <!-- Figure standing sideways to cable -->
    <circle cx="400" cy="240" r="35" fill="#ffb380"/>
    <ellipse cx="400" cy="330" rx="50" ry="65" fill="#6c8ebf"/>
    
    <!-- Arms holding at chest -->
    <line x1="380" y1="290" x2="340" y2="300" stroke="#ffb380" stroke-width="16" stroke-linecap="round"/>
    <line x1="420" y1="290" x2="340" y2="300" stroke="#ffb380" stroke-width="16" stroke-linecap="round"/>
    
    <!-- Extended arms showing press out -->
    <line x1="420" y1="290" x2="520" y2="295" stroke="#ffb380" stroke-width="14" stroke-linecap="round" stroke-dasharray="8,4" opacity="0.6"/>
    <line x1="380" y1="290" x2="520" y2="285" stroke="#ffb380" stroke-width="14" stroke-linecap="round" stroke-dasharray="8,4" opacity="0.6"/>
    
    <!-- Legs -->
    <line x1="385" y1="390" x2="380" y2="480" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    <line x1="415" y1="390" x2="420" y2="480" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    
    <!-- Arrow showing press out -->
    <path d="M 450 290 L 500 290 L 490 280 M 500 290 L 490 300" stroke="#ff6b6b" stroke-width="3" fill="none"/>
    
    <text x="400" y="540" font-family="Arial" font-size="16" fill="#666" text-anchor="middle">Press straight out, resist rotation</text>
  </svg>`,

  'dead-bug': `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect fill="#f4f4f4" width="800" height="600"/>
    <text x="400" y="40" font-family="Arial, sans-serif" font-size="24" fill="#333" text-anchor="middle" font-weight="bold">Dead Bug</text>
    
    <!-- Floor line -->
    <line x1="100" y1="400" x2="700" y2="400" stroke="#ccc" stroke-width="3"/>
    
    <!-- Figure lying on back -->
    <circle cx="400" cy="300" r="35" fill="#ffb380"/>
    <ellipse cx="400" cy="360" rx="50" ry="40" fill="#6c8ebf"/>
    
    <!-- Left arm extended up -->
    <line x1="370" y1="335" x2="320" y2="250" stroke="#ffb380" stroke-width="18" stroke-linecap="round"/>
    
    <!-- Right arm by side (on floor) -->
    <line x1="430" y1="345" x2="480" y2="385" stroke="#ffb380" stroke-width="18" stroke-linecap="round"/>
    
    <!-- Right leg bent up (knee at 90 degrees) -->
    <line x1="420" y1="390" x2="420" y2="320" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    <line x1="420" y1="320" x2="460" y2="320" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    
    <!-- Left leg extended (hovering) -->
    <line x1="380" y1="390" x2="300" y2="380" stroke="#444" stroke-width="20" stroke-linecap="round"/>
    
    <!-- Dotted lines showing alternating movement -->
    <line x1="430" y1="335" x2="480" y2="250" stroke="#ffb380" stroke-width="16" stroke-linecap="round" stroke-dasharray="8,4" opacity="0.4"/>
    <line x1="420" y1="390" x2="500" y2="380" stroke="#444" stroke-width="18" stroke-linecap="round" stroke-dasharray="8,4" opacity="0.4"/>
    
    <text x="400" y="480" font-family="Arial" font-size="16" fill="#666" text-anchor="middle">Opposite arm and leg extend, alternate sides</text>
    <text x="400" y="510" font-family="Arial" font-size="14" fill="#999" text-anchor="middle">Keep lower back flat on floor</text>
  </svg>`,

  'meal-prep': `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect fill="#f4f4f4" width="800" height="600"/>
    <text x="400" y="60" font-family="Arial, sans-serif" font-size="28" fill="#333" text-anchor="middle" font-weight="bold">Meal Prep</text>
    
    <!-- Meal prep containers -->
    <rect x="150" y="200" width="150" height="100" rx="10" fill="#fff" stroke="#444" stroke-width="3"/>
    <rect x="325" y="200" width="150" height="100" rx="10" fill="#fff" stroke="#444" stroke-width="3"/>
    <rect x="500" y="200" width="150" height="100" rx="10" fill="#fff" stroke="#444" stroke-width="3"/>
    
    <!-- Food items in containers -->
    <circle cx="200" cy="240" r="20" fill="#8bc34a"/>
    <circle cx="225" cy="250" r="15" fill="#8bc34a"/>
    <circle cx="250" cy="240" r="18" fill="#8bc34a"/>
    <ellipse cx="200" cy="265" rx="30" ry="15" fill="#ff9800"/>
    
    <rect x="340" y="225" width="50" height="30" fill="#795548"/>
    <circle cx="420" cy="240" r="15" fill="#4caf50"/>
    <circle cx="445" cy="245" r="12" fill="#4caf50"/>
    <ellipse cx="390" cy="265" rx="35" ry="12" fill="#ffc107"/>
    
    <rect x="515" y="230" width="45" height="25" fill="#e91e63"/>
    <circle cx="590" cy="235" r="18" fill="#cddc39"/>
    <circle cx="565" cy="250" r="14" fill="#cddc39"/>
    <ellipse cx="560" cy="270" rx="30" ry="10" fill="#ff5722"/>
    
    <!-- Utensils icon -->
    <line x1="380" y1="380" x2="380" y2="480" stroke="#666" stroke-width="8" stroke-linecap="round"/>
    <line x1="370" y1="390" x2="370" y2="420" stroke="#666" stroke-width="4"/>
    <line x1="390" y1="390" x2="390" y2="420" stroke="#666" stroke-width="4"/>
    
    <line x1="420" y1="380" x2="420" y2="480" stroke="#666" stroke-width="6" stroke-linecap="round"/>
    <path d="M 410 390 Q 410 410 420 420 Q 430 410 430 390" stroke="#666" stroke-width="4" fill="none"/>
    
    <text x="400" y="540" font-family="Arial" font-size="18" fill="#666" text-anchor="middle">Prepare healthy meals for the week</text>
  </svg>`,

  'checkin': `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect fill="#f4f4f4" width="800" height="600"/>
    <text x="400" y="60" font-family="Arial, sans-serif" font-size="28" fill="#333" text-anchor="middle" font-weight="bold">Weekly Check-In</text>
    
    <!-- Phone/device -->
    <rect x="275" y="150" width="250" height="350" rx="25" fill="#333" stroke="#222" stroke-width="4"/>
    <rect x="290" y="180" width="220" height="290" fill="#fff"/>
    
    <!-- App interface -->
    <text x="400" y="220" font-family="Arial" font-size="20" fill="#333" text-anchor="middle" font-weight="bold">EOS Gym Tracker</text>
    
    <!-- Progress chart -->
    <line x1="310" y1="400" x2="490" y2="400" stroke="#ddd" stroke-width="2"/>
    <polyline points="310,390 350,370 390,360 430,350 470,330" stroke="#4caf50" stroke-width="4" fill="none"/>
    <circle cx="310" cy="390" r="5" fill="#4caf50"/>
    <circle cx="350" cy="370" r="5" fill="#4caf50"/>
    <circle cx="390" cy="360" r="5" fill="#4caf50"/>
    <circle cx="430" cy="350" r="5" fill="#4caf50"/>
    <circle cx="470" cy="330" r="5" fill="#4caf50"/>
    
    <!-- Stats -->
    <text x="320" y="270" font-family="Arial" font-size="16" fill="#666" text-anchor="start">Weight:</text>
    <text x="470" y="270" font-family="Arial" font-size="18" fill="#333" text-anchor="end" font-weight="bold">-5 lbs</text>
    
    <text x="320" y="300" font-family="Arial" font-size="16" fill="#666" text-anchor="start">Workouts:</text>
    <text x="470" y="300" font-family="Arial" font-size="18" fill="#333" text-anchor="end" font-weight="bold">4/5</text>
    
    <!-- Checkmark -->
    <circle cx="400" cy="430" r="25" fill="#4caf50"/>
    <path d="M 390 430 L 397 437 L 410 420" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    
    <text x="400" y="540" font-family="Arial" font-size="18" fill="#666" text-anchor="middle">Track weight, measurements, progress</text>
  </svg>`,

  'placeholder': `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect fill="#f4f4f4" width="800" height="600"/>
    <text x="400" y="60" font-family="Arial, sans-serif" font-size="28" fill="#333" text-anchor="middle" font-weight="bold">Exercise</text>
    
    <!-- Generic dumbbell icon -->
    <rect x="200" y="280" width="400" height="40" rx="5" fill="#444"/>
    <circle cx="200" cy="300" r="50" fill="#666" stroke="#444" stroke-width="4"/>
    <circle cx="600" cy="300" r="50" fill="#666" stroke="#444" stroke-width="4"/>
    
    <circle cx="200" cy="300" r="35" fill="#888"/>
    <circle cx="600" cy="300" r="35" fill="#888"/>
    
    <text x="400" y="420" font-family="Arial" font-size="20" fill="#666" text-anchor="middle">Gym Equipment</text>
  </svg>`,
};

console.log('Creating accurate exercise diagrams...\n');

for (const [name, svg] of Object.entries(exercises)) {
  const jpgPath = path.join(IMAGES_DIR, `${name}.jpg`);
  fs.writeFileSync(jpgPath, svg);
  console.log(`✓ ${name}.jpg (SVG diagram)`);
}

console.log('\n✓ Created 7 exercise diagrams');
console.log('  (face-pull, triceps-pushdown, pallof-press, dead-bug, meal-prep, checkin, placeholder)');
