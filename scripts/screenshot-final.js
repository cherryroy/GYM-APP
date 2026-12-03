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
  
  // Close FirstRunDialog by clicking the "Skip for Now" or "Save & Continue" button
  console.log('Closing welcome dialog...');
  try {
    const skipBtn = page.locator('button:has-text("Skip for Now"), button:has-text("Save & Continue")');
    await skipBtn.first().click({ timeout: 5000 });
    await page.waitForTimeout(2000);
    console.log('Welcome dialog closed');
  } catch (e) {
    console.log('No welcome dialog or already closed');
  }
  
  // Click Monday
  console.log('Clicking Monday button...');
  const mondayBtn = page.locator('button:has-text("Mon")');
  await mondayBtn.first().click();
  await page.waitForTimeout(3000);
  
  // Take Monday screenshot
  await page.screenshot({ path: 'screenshots/monday-day-view.png', fullPage: true });
  console.log('✓ Monday saved');
  
  // Click Thursday
  console.log('Clicking Thursday button...');
  const thursdayBtn = page.locator('button:has-text("Thu")');
  await thursdayBtn.first().click();
  await page.waitForTimeout(3000);
  
  // Take Thursday screenshot
  await page.screenshot({ path: 'screenshots/thursday-day-view.png', fullPage: true });
  console.log('✓ Thursday saved');
  
  // On mobile, need to open hamburger menu first, then click Progress
  console.log('Opening mobile menu...');
  try {
    // Find and click the hamburger menu button (has Menu icon)
    const menuBtn = page.locator('button.md\\:hidden').first();
    await menuBtn.click();
    await page.waitForTimeout(1000);
    console.log('Mobile menu opened');
  } catch (e) {
    console.log('Menu button click failed:', e.message);
  }
  
  // Now click Progress button
  console.log('Clicking Progress...');
  try {
    const progressBtn = page.locator('button').filter({ hasText: /Progress/i });
    await progressBtn.first().click();
    await page.waitForTimeout(3000);
    console.log('Progress button clicked');
  } catch (e) {
    console.log('Progress click failed:', e.message);
  }
  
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
