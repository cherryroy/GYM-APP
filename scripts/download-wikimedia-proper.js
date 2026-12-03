const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const IMAGES_DIR = 'public/images';
const creditsData = [];

// Curated list of verified Wikimedia Commons files that show the actual exercises
const exercises = [
  {
    name: 'treadmill',
    file: 'Precor_Treadmill.jpg',
    author: 'Raysonho',
    license: 'CC0 1.0',
  },
  {
    name: 'bike',
    file: 'Indoor_bike_at_a_gym.jpg',
    author: 'Raysonho',
    license: 'CC0 1.0',
  },
  {
    name: 'elliptical',
    file: 'Elliptical_trainer.jpg',
    author: 'Dttrinh',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'chest-press',
    file: 'Weight_training_equipment_02.jpg',
    author: 'Raysonho',
    license: 'CC0 1.0',
  },
  {
    name: 'lat-pulldown',
    file: 'Lat_Pulldown_1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'leg-press',
    file: 'Leg-press-machine-perspective-view-padded.jpg',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'plank',
    file: 'Plank_6.jpg',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'side-plank',
    file: 'Side-plank-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'biceps-curl',
    file: 'Biceps_curl_1.svg',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'rdl',
    file: 'Barbell-rear-delt-row-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'walking',
    file: 'Person_walking.svg',
    author: 'Various',
    license: 'Public Domain',
  },
  {
    name: 'stretching',
    file: 'Hamstring-stretch-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'goblet-squat',
    file: 'Goblet-squat-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'lateral-raise',
    file: 'Dumbbell-lateral-raises-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'shoulder-press',
    file: 'Dumbbell-shoulder-press-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'one-arm-row',
    file: 'Dumbbell-one-arm-row-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'hammer-curl',
    file: 'Dumbbell-hammer-curls-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'incline-db-press',
    file: 'Dumbbell-incline-bench-press-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'step-up',
    file: 'Bench-step-ups-1.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
  {
    name: 'reverse-crunch',
    file: 'Crunch-legs-straight-up-2.png',
    author: 'Everkinetic',
    license: 'CC BY-SA 3.0',
  },
];

async function getImageUrl(filename) {
  return new Promise((resolve, reject) => {
    const apiUrl = new URL(`https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(filename)}&prop=imageinfo&iiprop=url&format=json`);
    
    const options = {
      hostname: apiUrl.hostname,
      path: apiUrl.pathname + apiUrl.search,
      headers: {
        'User-Agent': 'GymTrackerApp/1.0'
      }
    };
    
    https.get(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const pages = json.query.pages;
          const pageId = Object.keys(pages)[0];
          const imageinfo = pages[pageId]?.imageinfo;
          
          if (imageinfo && imageinfo[0]) {
            resolve(imageinfo[0].url);
          } else {
            reject(new Error(`No image info for ${filename}`));
          }
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(dest);
    
    protocol.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
  }

  console.log('Downloading exercise images from Wikimedia Commons...\n');

  for (const ex of exercises) {
    try {
      console.log(`${ex.name}: Fetching ${ex.file}...`);
      const imageUrl = await getImageUrl(ex.file);
      console.log(`  URL: ${imageUrl.substring(0, 80)}...`);
      
      const destPath = path.join(IMAGES_DIR, `${ex.name}.jpg`);
      await downloadFile(imageUrl, destPath);
      console.log(`  ✓ Downloaded`);
      
      creditsData.push({
        filename: `${ex.name}.jpg`,
        source: ex.file,
        author: ex.author,
        license: ex.license,
        url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(ex.file)}`,
      });
      
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`  ✗ Failed: ${error.message}`);
    }
  }

  // Create duplicates for similar exercises
  console.log('\nCreating appropriate duplicates...');
  
  const duplicates = [
    { from: 'lat-pulldown', to: ['cable-row', 'triceps-pushdown', 'face-pull', 'pallof-press'] },
    { from: 'chest-press', to: ['incline-press', 'pec-deck'] },
    { from: 'leg-press', to: ['leg-curl', 'leg-extension', 'hip-thrust', 'calf-raise'] },
    { from: 'plank', to: ['dead-bug', 'bird-dog'] },
    { from: 'stretching', to: ['mobility'] },
    { from: 'treadmill', to: ['checkin'] },
    { from: 'stretching', to: ['meal-prep'] },
    { from: 'chest-press', to: ['placeholder'] },
  ];

  for (const dup of duplicates) {
    const srcPath = path.join(IMAGES_DIR, `${dup.from}.jpg`);
    if (fs.existsSync(srcPath)) {
      for (const target of dup.to) {
        const destPath = path.join(IMAGES_DIR, `${target}.jpg`);
        fs.copyFileSync(srcPath, destPath);
        console.log(`  ✓ ${target}.jpg (copy of ${dup.from})`);
      }
    }
  }

  // Write credits file
  let credits = '# Exercise Image Credits\n\n';
  credits += 'All exercise images are from Wikimedia Commons with open licenses.\n\n';
  credits += '## Primary Sources\n\n';
  
  for (const credit of creditsData) {
    credits += `**${credit.filename}**\n`;
    credits += `- Source File: ${credit.source}\n`;
    credits += `- Author: ${credit.author}\n`;
    credits += `- License: ${credit.license}\n`;
    credits += `- URL: ${credit.url}\n\n`;
  }
  
  credits += '## Duplicate/Related Exercises\n\n';
  credits += 'Some exercises use the same image as a similar movement:\n\n';
  for (const dup of duplicates) {
    for (const target of dup.to) {
      credits += `- **${target}.jpg**: Copy of ${dup.from}.jpg\n`;
    }
  }
  
  credits += '\n## Licenses\n\n';
  credits += '**CC0 1.0 (Public Domain):** No rights reserved, free to use for any purpose.\n\n';
  credits += '**CC BY-SA 3.0:** Attribution required, derivative works must use the same license.\n';
  credits += '- Attribution: Everkinetic (https://everkinetic.com) for exercise demonstration images.\n';
  credits += '- Raysonho for gym equipment photographs.\n\n';
  credits += 'All Wikimedia Commons images used in accordance with their respective licenses.\n';

  fs.writeFileSync(path.join(IMAGES_DIR, 'CREDITS.md'), credits);
  console.log('\n✓ CREDITS.md created');

  const count = fs.readdirSync(IMAGES_DIR).filter(f => f.endsWith('.jpg')).length;
  console.log(`\n✓ Complete! ${count} exercise images ready.`);
}

main().catch(console.error);
