const fs = require('fs');
const https = require('https');
const http = require('http');

const exercises = [
  { name: 'treadmill', search: 'treadmill gym', type: 'cardio' },
  { name: 'chest-press', search: 'chest press machine gym', type: 'machine' },
  { name: 'lat-pulldown', search: 'lat pulldown machine', type: 'machine' },
  { name: 'cable-row', search: 'seated cable row machine', type: 'machine' },
  { name: 'incline-db-press', search: 'incline dumbbell press bench', type: 'freeweight' },
  { name: 'lateral-raise', search: 'lateral raise dumbbell shoulder', type: 'freeweight' },
  { name: 'triceps-pushdown', search: 'triceps pushdown cable', type: 'cable' },
  { name: 'biceps-curl', search: 'biceps curl dumbbell', type: 'freeweight' },
  { name: 'leg-press', search: 'leg press machine', type: 'machine' },
  { name: 'rdl', search: 'romanian deadlift dumbbell barbell', type: 'freeweight' },
  { name: 'leg-curl', search: 'leg curl machine hamstring', type: 'machine' },
  { name: 'leg-extension', search: 'leg extension machine', type: 'machine' },
  { name: 'calf-raise', search: 'calf raise machine standing', type: 'machine' },
  { name: 'plank', search: 'plank exercise position', type: 'bodyweight' },
  { name: 'dead-bug', search: 'dead bug core exercise', type: 'bodyweight' },
  { name: 'bike', search: 'stationary bike indoor cycling', type: 'cardio' },
  { name: 'stretching', search: 'stretching flexibility exercise', type: 'bodyweight' },
  { name: 'bird-dog', search: 'bird dog exercise core', type: 'bodyweight' },
  { name: 'side-plank', search: 'side plank exercise', type: 'bodyweight' },
  { name: 'incline-press', search: 'incline bench press machine', type: 'machine' },
  { name: 'one-arm-row', search: 'one arm dumbbell row', type: 'freeweight' },
  { name: 'pec-deck', search: 'pec deck fly machine', type: 'machine' },
  { name: 'shoulder-press', search: 'shoulder press dumbbell seated', type: 'freeweight' },
  { name: 'face-pull', search: 'face pull cable rope', type: 'cable' },
  { name: 'hammer-curl', search: 'hammer curl dumbbell', type: 'freeweight' },
  { name: 'goblet-squat', search: 'goblet squat dumbbell', type: 'freeweight' },
  { name: 'hip-thrust', search: 'hip thrust barbell bench', type: 'freeweight' },
  { name: 'step-up', search: 'step up exercise box', type: 'bodyweight' },
  { name: 'pallof-press', search: 'pallof press cable core', type: 'cable' },
  { name: 'reverse-crunch', search: 'reverse crunch exercise', type: 'bodyweight' },
  { name: 'elliptical', search: 'elliptical machine cardio', type: 'cardio' },
  { name: 'walking', search: 'walking outdoor exercise', type: 'cardio' },
  { name: 'mobility', search: 'mobility stretching foam roller', type: 'bodyweight' },
  { name: 'checkin', search: 'fitness tracking phone app', type: 'lifestyle' },
  { name: 'meal-prep', search: 'meal prep healthy food containers', type: 'lifestyle' },
  { name: 'placeholder', search: 'gym equipment fitness', type: 'general' },
];

async function searchWikimedia(query) {
  return new Promise((resolve, reject) => {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srsearch=${encodeURIComponent(query)}&format=json&srlimit=5`;
    
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const results = json.query?.search || [];
          resolve(results.map(r => ({
            title: r.title,
            source: 'wikimedia',
            url: `https://commons.wikimedia.org/wiki/${encodeURIComponent(r.title)}`,
          })));
        } catch (e) {
          resolve([]);
        }
      });
    }).on('error', () => resolve([]));
  });
}

async function main() {
  console.log('Searching for exercise images...\n');
  
  for (const ex of exercises) {
    console.log(`\n${ex.name}:`);
    console.log(`  Searching: "${ex.search}"`);
    
    const wikiResults = await searchWikimedia(ex.search);
    
    if (wikiResults.length > 0) {
      console.log(`  Found ${wikiResults.length} Wikimedia results:`);
      wikiResults.slice(0, 3).forEach((r, i) => {
        console.log(`    ${i + 1}. ${r.title}`);
      });
    } else {
      console.log(`  No Wikimedia results`);
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log('\n\nSearch complete. Manual review and download needed.');
}

main().catch(console.error);
