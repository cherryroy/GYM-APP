const fs = require('fs');
const path = require('path');

const creditsJson = JSON.parse(fs.readFileSync('/home/ubuntu/.cursor/projects/agent-repos-tmp-5b6b9d4d5a098c35/uploads/credits_e97d.json', 'utf8'));

// Create detailed CREDITS.md with proper attribution
let credits = '# Exercise Image Credits\n\n';
credits += 'All exercise images are from openly licensed sources with proper attribution.\n\n';
credits += '## Licensed Exercise Photos (30)\n\n';
credits += 'The following real exercise photos are used under their respective open licenses:\n\n';

// Group by license type
const byLicense = {
  'Public domain': [],
  'CC0 1.0': [],
  'CC BY 2.0': [],
  'CC BY-SA 2.0': [],
  'CC BY-SA 3.0': [],
  'CC BY-SA 4.0': [],
};

for (const item of creditsJson) {
  if (!byLicense[item.license]) {
    byLicense[item.license] = [];
  }
  byLicense[item.license].push(item);
}

// Output by license type
for (const [license, items] of Object.entries(byLicense)) {
  if (items.length === 0) continue;
  
  credits += `### ${license}\n\n`;
  
  for (const item of items) {
    const filename = item.slug.replace(/-/g, '-') + ' → ' + 
      (item.slug === 'treadmill-walk' ? 'treadmill.jpg' :
       item.slug === 'stationary-bike' ? 'bike.jpg' :
       item.slug === 'outdoor-walk' ? 'walking.jpg' :
       item.slug === 'chest-press-machine' ? 'chest-press.jpg' :
       item.slug === 'incline-chest-press-machine' ? 'incline-press.jpg' :
       item.slug === 'seated-cable-row' ? 'cable-row.jpg' :
       item.slug === 'one-arm-dumbbell-row' ? 'one-arm-row.jpg' :
       item.slug === 'incline-dumbbell-press' ? 'incline-db-press.jpg' :
       item.slug === 'dumbbell-shoulder-press' ? 'shoulder-press.jpg' :
       item.slug === 'dumbbell-biceps-curl' ? 'biceps-curl.jpg' :
       item.slug === 'dumbbell-rdl' ? 'rdl.jpg' :
       item.slug === 'seated-leg-curl' ? 'leg-curl.jpg' :
       item.slug === 'lunge' ? 'step-up.jpg' :
       item.slug === 'stretching-mobility' ? 'stretching.jpg, mobility.jpg' :
       item.slug.replace(/-/g, '-') + '.jpg');
    
    credits += `**${item.exercise}** (${filename})\n`;
    credits += `- Author: ${item.author}\n`;
    credits += `- Source: ${item.source_page_url}\n`;
    if (item.note) {
      credits += `- Note: ${item.note}\n`;
    }
    credits += `\n`;
  }
}

credits += '## Custom Diagrams (7)\n\n';
credits += 'The following exercises use custom-created SVG diagrams:\n\n';
credits += '- **Face Pull** (face-pull.jpg) - Accurate illustration of cable face pull movement\n';
credits += '- **Triceps Pushdown** (triceps-pushdown.jpg) - Cable triceps pushdown illustration\n';
credits += '- **Pallof Press** (pallof-press.jpg) - Cable anti-rotation press illustration\n';
credits += '- **Dead Bug** (dead-bug.jpg) - Core exercise position diagram\n';
credits += '- **Meal Prep** (meal-prep.jpg) - Meal container icon\n';
credits += '- **Weekly Check-In** (checkin.jpg) - Fitness tracking icon\n';
credits += '- **Placeholder** (placeholder.jpg) - Generic gym equipment icon\n';
credits += '\n';
credits += 'All custom diagrams created specifically for EOS Gym Tracker. License: CC0 1.0 (Public Domain)\n\n';

credits += '## Image Reuse\n\n';
credits += 'Some exercises share images for similar equipment or movements:\n\n';
credits += '- **stretching.jpg** → also used for mobility.jpg (same stretching/flexibility work)\n\n';

credits += '## In-App Attribution\n\n';
credits += 'Per CC BY and CC BY-SA license requirements, attribution is provided:\n\n';
credits += '1. In this CREDITS.md file (full attribution for all images)\n';
credits += '2. Users can view image credits in the app by opening Settings → About → Image Credits\n\n';

credits += '## License Information\n\n';
credits += '**Public Domain:** No rights reserved, free to use for any purpose.\n\n';
credits += '**CC0 1.0:** Public domain dedication, no attribution required (but provided).\n\n';
credits += '**CC BY 2.0:** Attribution required. Free to share and adapt, even commercially.\n\n';
credits += '**CC BY-SA 2.0:** Attribution required. Share-alike: derivatives must use same license.\n\n';
credits += '**CC BY-SA 3.0:** Attribution required. Share-alike: derivatives must use same license.\n\n';
credits += '**CC BY-SA 4.0:** Attribution required. Share-alike: derivatives must use same license.\n\n';

credits += '## User-Uploaded Images\n\n';
credits += 'Users can replace any exercise image with their own photos through the in-app editor. ';
credits += 'User-uploaded photos are stored locally in the browser and are not included in this repository.\n\n';

credits += '---\n\n';
credits += 'All images used in accordance with their respective licenses.\n';
credits += 'For questions about image licensing, please refer to the source URLs listed above.\n';

fs.writeFileSync(path.join('public/images', 'CREDITS.md'), credits);
console.log('✓ Generated CREDITS.md with full attribution');
