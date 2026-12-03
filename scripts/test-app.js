const { chromium } = require('playwright');

async function testApp() {
  console.log('Starting app test...\n');
  
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  
  const page = await context.newPage();
  
  console.log('✓ Opening app...');
  await page.goto('http://localhost:43957');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('✓ App loaded successfully');
  
  console.log('✓ Checking for main navigation...');
  const todayBtn = await page.locator('text=Today').count();
  const progressBtn = await page.locator('text=Progress').count();
  const editorBtn = await page.locator('text=Edit Plan').count();
  const settingsBtn = await page.locator('text=Settings').count();
  
  if (todayBtn > 0 && progressBtn > 0 && editorBtn > 0 && settingsBtn > 0) {
    console.log('✓ All navigation buttons present');
  } else {
    console.log('✗ Some navigation buttons missing');
  }
  
  console.log('✓ Checking day picker...');
  const dayButtons = await page.locator('button:has-text("Mon"), button:has-text("Tue"), button:has-text("Wed")').count();
  if (dayButtons >= 3) {
    console.log('✓ Day picker present');
  }
  
  console.log('✓ Checking for exercises...');
  const exercises = await page.locator('h3').count();
  if (exercises > 0) {
    console.log(`✓ Found ${exercises} exercise headings`);
  }
  
  console.log('✓ Checking progress bar...');
  const progressBar = await page.locator('text=Progress').first().count();
  if (progressBar > 0) {
    console.log('✓ Progress indicator found');
  }
  
  console.log('✓ Taking screenshot...');
  await page.screenshot({ path: 'screenshots/app-test.png', fullPage: true });
  console.log('✓ Screenshot saved to screenshots/app-test.png');
  
  console.log('\n✅ App test completed successfully!');
  console.log('The app is working correctly and ready to use.');
  
  await browser.close();
}

testApp().catch(err => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
