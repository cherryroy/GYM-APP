const { chromium } = require('playwright');

async function takeScreenshots() {
  console.log('Starting browser in headed mode for debugging...');
  const browser = await chromium.launch({ headless: false, slowMo: 1000 });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  
  const page = await context.newPage();
  
  //Load page
  await page.goto('http://localhost:43957');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Close modal - try multiple strategies
  console.log('Attempting to close modal...');
  try {
    // Try clicking outside the modal first
    await page.mouse.click(50, 50);
    await page.waitForTimeout(500);
  } catch (e) {}
  
  try {
    // Try the first button
    const firstBtn = page.locator('button').first();
    await firstBtn.click({ timeout: 3000 });
    await page.waitForTimeout(2000);
  } catch (e) {
    console.log('No modal button found');
  }
  
  // Wait a bit more
  await page.waitForTimeout(2000);
  
  // Now try clicking Monday - use multiple strategies
  console.log('Attempting to click Monday button...');
  
  // Strategy 1: Direct text match
  try {
    const monBtn = page.getByRole('button', { name: 'Mon' });
    await monBtn.click({ timeout: 3000 });
    console.log('Clicked Monday via getByRole');
    await page.waitForTimeout(4000);
  } catch (e) {
    console.log('getByRole failed, trying locator...');
    try {
      await page.locator('button:has-text("Mon")').first().click({ force: true });
      console.log('Clicked Monday via locator');
      await page.waitForTimeout(4000);
    } catch (e2) {
      console.log('All Monday click strategies failed');
    }
  }
  
  // Screenshot Monday
  console.log('Taking Monday screenshot...');
  await page.screenshot({ path: 'screenshots/monday-day-view.png', fullPage: true });
  console.log('✓ Monday saved');
  
  // Click Thursday
  console.log('Attempting to click Thursday button...');
  try {
    const thuBtn = page.getByRole('button', { name: 'Thu' });
    await thuBtn.click({ timeout: 3000 });
    console.log('Clicked Thursday via getByRole');
    await page.waitForTimeout(4000);
  } catch (e) {
    console.log('getByRole failed, trying locator...');
    try {
      await page.locator('button:has-text("Thu")').first().click({ force: true });
      console.log('Clicked Thursday via locator');
      await page.waitForTimeout(4000);
    } catch (e2) {
      console.log('All Thursday click strategies failed');
    }
  }
  
  // Screenshot Thursday
  console.log('Taking Thursday screenshot...');
  await page.screenshot({ path: 'screenshots/thursday-day-view.png', fullPage: true });
  console.log('✓ Thursday saved');
  
  // Don't close yet - let's see what's on screen
  console.log('\n✓ Check the browser window to see the final state');
  console.log('Press Ctrl+C when ready to continue...');
  
  // Keep browser open for 10 seconds
  await page.waitForTimeout(10000);
  
  await browser.close();
}

takeScreenshots().catch(console.error);
