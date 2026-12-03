const { chromium } = require('playwright');

async function takeScreenshots() {
  console.log('Starting browser...');
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  
  const page = await context.newPage();
  
  await page.goto('http://localhost:43957');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Handle welcome screen - look for and close any modal
  console.log('Checking for welcome modal...');
  await page.waitForTimeout(1000);
  
  // Look for modal overlay and close button
  const modal = page.locator('[class*="fixed"][class*="inset-0"]');
  if (await modal.count() > 0) {
    console.log('Modal found, looking for close button...');
    // Try to find a button with "Start", "Get Started", "Begin", or "OK" text
    const closeBtn = page.locator('button').filter({ hasText: /(Start|Begin|OK|Continue|Got it)/i });
    if (await closeBtn.count() > 0) {
      await closeBtn.first().click({ force: true });
      await page.waitForTimeout(2000);
      console.log('Modal closed');
    }
  }
  
  // Now click Monday - wait a bit more for state to settle
  console.log('Navigating to Monday...');
  await page.waitForTimeout(1000);
  
  // Check what day we're on initially
  const initialDay = await page.locator('button').filter({ hasText: /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/ })
    .filter({ has: page.locator('[class*="bg-blue"]') }).textContent();
  console.log(`Initially on: ${initialDay || 'unknown'}`);
  
  // Find and click the Mon button in the day selector row  
  const mondayBtn = page.locator('button').filter({ hasText: /^Mon$/i });
  console.log(`Monday buttons found: ${await mondayBtn.count()}`);
  
  // Double click to ensure it registers
  await mondayBtn.first().click({ force: true });
  await page.waitForTimeout(500);
  await mondayBtn.first().click({ force: true });
  await page.waitForTimeout(3000); // Wait longer for state update
  
  // Check what day we're on after clicking
  const afterDay = await page.locator('button').filter({ hasText: /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/ })
    .filter({ has: page.locator('[class*="bg-blue"]') }).textContent();
  console.log(`After clicking Mon: ${afterDay || 'unknown'}`);
  
  // Verify we're on Monday by checking for Monday exercises
  const mondayCheck = await page.locator('text=Chest Press Machine').count();
  console.log(`Monday verification: ${mondayCheck > 0 ? 'Found Chest Press' : 'NOT found'}`);
  
  // Take screenshot
  await page.screenshot({ path: 'screenshots/monday-day-view.png', fullPage: true });
  console.log('✓ Monday view saved');
  
  // Click Thursday
  console.log('Navigating to Thursday...');
  const thursdayBtn = page.locator('button').filter({ hasText: 'Thu' }).first();
  await thursdayBtn.click({ force: true });
  await page.waitForTimeout(3000);
  
  // Verify we're on Thursday by checking for Thursday exercises
  const thursdayCheck = await page.locator('text=Face Pulls').count();
  console.log(`Thursday verification: ${thursdayCheck > 0 ? 'Found Face Pulls' : 'NOT found'}`);
  
  await page.screenshot({ path: 'screenshots/thursday-day-view.png', fullPage: true });
  console.log('✓ Thursday view saved');
  
  // Navigate to Progress view using a fresh page load
  console.log('Taking Progress view screenshot...');
  await browser.close();
  
  const browser3 = await chromium.launch();
  const context3 = await browser3.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const page3 = await context3.newPage();
  await page3.goto('http://localhost:43957');
  await page3.waitForLoadState('networkidle');
  await page3.waitForTimeout(2000);
  
  // Close modal
  if (await page3.locator('button').count() > 0) {
    await page3.locator('button').first().click({ force: true });
    await page3.waitForTimeout(1000);
  }
  
  // Click Progress in bottom nav - use coordinates since it's in fixed nav
  // Bottom nav buttons are typically at y=800+ for viewport height 844
  await page3.mouse.click(300, 820);  // Right side of bottom nav where Progress should be
  await page3.waitForTimeout(2000);
  
  await page3.screenshot({ path: 'screenshots/progress-view.png', fullPage: true });
  console.log('✓ Progress view saved');
  
  await browser3.close();
  
  await browser.close();
  
  // Now take exercise grid screenshot with larger viewport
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
  console.log('  - screenshots/monday-day-view.png');
  console.log('  - screenshots/thursday-day-view.png');
  console.log('  - screenshots/exercise-images-grid.png');
}

takeScreenshots().catch(console.error);
