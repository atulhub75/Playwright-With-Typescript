import { Browser, chromium, FrameLocator, Locator, Page } from "@playwright/test"

let page:Page;
(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    });

   let page= await browser.newPage();

   await page.goto('https://orangehrm.com/contact-sales');
  
   await page.locator('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll').click();
   // 1. scroll in to view
//    await page.getByText('Careers', { exact: true }).nth(2).scrollIntoViewIfNeeded();
//    await page.getByText('Careers', { exact: true }).nth(2).click();

// 2. scroll down 1000 pixel
// await page.evaluate(()=> window.scrollBy(0,1000));
// await page.waitForTimeout(2000);
// await page.evaluate(()=> window.scrollBy(0,2000));

// scroll to bottom
await page.evaluate(()=> window.scrollBy(0,document.body.scrollHeight));
await page.waitForTimeout(2000);



})();