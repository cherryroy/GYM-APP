const { chromium } = require('playwright');

async function takeScreenshots() {
  console.log('Starting browser...');
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  
  const page = await context.newPage();
  
  // Load page
  await page.goto('http://localhost:43957');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  // Clear IndexedDB to start fresh
  console.log('Clearing IndexedDB...');
  await page.evaluate(() => {
    return new Promise((resolve) => {
      const dbs = indexedDB.databases ? indexedDB.databases() : Promise.resolve([{ name: 'GymTrackerDB' }]);
      dbs.then(databases => {
        databases.forEach(db => {
          if (db.name) indexedDB.deleteDatabase(db.name);
        });
        setTimeout(resolve, 1000);
      });
    });
  });
  
  // Reload page
  await page.reload();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Close welcome modal
  console.log('Closing modal...');
  try {
    const buttons = await page.locator('button').all();
    if (buttons.length > 0) {
      await buttons[0].click();
      await page.waitForTimeout(2000);
    }
  } catch (e) {
    console.log('Modal handling:', e.message);
  }
  
  // Click Monday
  console.log('Clicking Monday...');
  const mondayButtons = await page.locator('button').all();
  for (const btn of mondayButtons) {
    const text = await btn.textContent();
    if (text && text.includes('Mon')) {
      await btn.click();
      console.log('Found and clicked Monday button');
      break;
    }
  }
  await page.waitForTimeout(4000);
  
  // Take Monday screenshot
  await page.screenshot({ path: 'screenshots/monday-day-view.png', fullPage: true });
  console.log('✓ Monday saved');
  
  // Click Thursday
  console.log('Clicking Thursday...');
  const thursdayButtons = await page.locator('button').all();
  for (const btn of thursdayButtons) {
    const text = await btn.textContent();
    if (text && text.includes('Thu')) {
      await btn.click();
      console.log('Found and clicked Thursday button');
      break;
    }
  }
  await page.waitForTimeout(4000);
  
  // Take Thursday screenshot
  await page.screenshot({ path: 'screenshots/thursday-day-view.png', fullPage: true });
  console.log('✓ Thursday saved');
  
  // Click Progress (bottom nav, right area)
  console.log('Clicking Progress...');
  await page.mouse.click(300, 820);
  await page.waitForTimeout(3000);
  
  await page.screenshot({ path: 'screenshots/progress-view.png', fullPage: true });
  console.log('✓ Progress saved');
  
  await browser.close();
  
  // Exercise grid
  console.log('\nTaking exercise grid screenshot...');
  const browser2 = await chromium.launch();
  const context2 = await browser2.newContext({
    viewport: { width: 1920, height: 3000 },
    deviceScaleFactor: 1,
  });
  
  const page2 = await context2.newPage();
  const htmlPath = require('path').resolve(__dirname, 'create-exercise-grid.html');
  await page2.goto(`file://${htmlPath}`);
  await page2.waitForTimeout(2000);
  await page2.screenshot({ path: 'screenshots/exercise-images-grid.png', fullPage: true });
  console.log('✓ Exercise grid saved');
  
  await browser2.close();
  
  console.log('\n✅ All screenshots completed!');
}

takeScreenshots().catch(console.error);
