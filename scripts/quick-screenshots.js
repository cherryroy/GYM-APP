const { chromium } = require('playwright');

async function takeScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  
  const page = await context.newPage();
  
  await page.goto('http://localhost:43957');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  console.log('Taking Day View screenshot...');
  await page.screenshot({ path: 'screenshots/day-view.png', fullPage: false });
  
  const progressBtn = page.locator('text=Progress').first();
  if (await progressBtn.isVisible()) {
    await progressBtn.click();
    await page.waitForTimeout(2000);
    console.log('Taking Progress View screenshot...');
    await page.screenshot({ path: 'screenshots/progress-view.png', fullPage: false });
  }
  
  const editorBtn = page.locator('text=Edit Plan').first();
  if (await editorBtn.isVisible()) {
    await editorBtn.click();
    await page.waitForTimeout(2000);
    console.log('Taking Editor View screenshot...');
    await page.screenshot({ path: 'screenshots/editor-view.png', fullPage: false });
  }
  
  await browser.close();
  console.log('Screenshots completed!');
}

takeScreenshots().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
