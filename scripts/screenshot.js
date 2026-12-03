const { chromium } = require('playwright');

async function takeScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  
  const page = await context.newPage();
  
  await page.goto('http://localhost:43957', { waitUntil: 'networkidle' });
  
  await page.waitForTimeout(2000);
  
  console.log('Taking Day View screenshot...');
  await page.screenshot({ path: 'screenshots/01-day-view.png', fullPage: true });
  
  await page.click('button:has-text("Progress")');
  await page.waitForTimeout(1500);
  console.log('Taking Progress View screenshot...');
  await page.screenshot({ path: 'screenshots/02-progress-view.png', fullPage: true });
  
  await page.click('button:has-text("Edit Plan")');
  await page.waitForTimeout(1500);
  console.log('Taking Editor View screenshot...');
  await page.screenshot({ path: 'screenshots/03-editor-view.png', fullPage: true });
  
  const mondayButton = page.locator('button:has-text("Monday")').first();
  await mondayButton.click();
  await page.waitForTimeout(1000);
  console.log('Taking Editor Expanded screenshot...');
  await page.screenshot({ path: 'screenshots/04-editor-expanded.png', fullPage: true });
  
  await page.click('button:has-text("Settings")');
  await page.waitForTimeout(1500);
  console.log('Taking Settings View screenshot...');
  await page.screenshot({ path: 'screenshots/05-settings-view.png', fullPage: true });
  
  await browser.close();
  console.log('Screenshots saved to screenshots/');
}

takeScreenshots().catch(console.error);
