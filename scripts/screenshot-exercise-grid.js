const { chromium } = require('playwright');
const path = require('path');

async function screenshotGrid() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1920, height: 3000 },
    deviceScaleFactor: 1,
  });
  
  const page = await context.newPage();
  
  const htmlPath = path.resolve(__dirname, 'create-exercise-grid.html');
  await page.goto(`file://${htmlPath}`);
  await page.waitForTimeout(2000);
  
  console.log('Taking screenshot of exercise grid...');
  await page.screenshot({ 
    path: 'screenshots/exercise-grid-verification.png',
    fullPage: true 
  });
  
  console.log('✓ Screenshot saved to screenshots/exercise-grid-verification.png');
  
  await browser.close();
}

screenshotGrid().catch(console.error);
