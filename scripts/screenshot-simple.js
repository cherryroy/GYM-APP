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
  
  // Close modal - click any button that might be a close button
  console.log('Attempting to close modal...');
  try {
    await page.locator('button').first().click({ timeout: 5000, force: true });
    await page.waitForTimeout(2000);
  } catch (e) {
    console.log('No modal or already closed');
  }
  
  // Click Monday button
  console.log('Clicking Monday button...');
  try {
    await page.locator('button:has-text("Mon")').first().click({ timeout: 5000, force: true });
    await page.waitForTimeout(4000);
  } catch (e) {
    console.log('Monday click failed:', e.message);
  }
  
  // Screenshot Monday
  console.log('Taking Monday screenshot...');
  await page.screenshot({ path: 'screenshots/monday-day-view.png', fullPage: true });
  console.log('✓ Monday saved');
  
  // Click Thursday button
  console.log('Clicking Thursday button...');
  try {
    await page.locator('button:has-text("Thu")').first().click({ timeout: 5000, force: true });
    await page.waitForTimeout(4000);
  } catch (e) {
    console.log('Thursday click failed:', e.message);
  }
  
  // Screenshot Thursday
  console.log('Taking Thursday screenshot...');
  await page.screenshot({ path: 'screenshots/thursday-day-view.png', fullPage: true });
  console.log('✓ Thursday saved');
  
  // Click Progress using mouse coordinates (bottom nav, right side)
  console.log('Clicking Progress...');
  await page.mouse.click(300, 820);
  await page.waitForTimeout(3000);
  
  // Screenshot Progress
  console.log('Taking Progress screenshot...');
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
