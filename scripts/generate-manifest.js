const fs = require('fs');
const path = require('path');

const basePath = process.env.GITHUB_PAGES === 'true' ? '/GYM-APP' : '';

const manifest = {
  name: "EOS Gym Tracker",
  short_name: "Gym Tracker",
  description: "Personal gym and weight-loss tracker for Charan at EOS Fitness",
  start_url: `${basePath}/`,
  scope: `${basePath}/`,
  display: "standalone",
  background_color: "#111827",
  theme_color: "#1f2937",
  orientation: "portrait",
  icons: [
    {
      src: `${basePath}/icon-192.png`,
      sizes: "192x192",
      type: "image/png",
      purpose: "any maskable"
    },
    {
      src: `${basePath}/icon-512.png`,
      sizes: "512x512",
      type: "image/png",
      purpose: "any maskable"
    }
  ]
};

const outputPath = path.join(__dirname, '..', 'public', 'manifest.json');
fs.writeFileSync(outputPath, JSON.stringify(manifest, null, 2));

console.log(`✓ Generated manifest.json with basePath: "${basePath}"`);
