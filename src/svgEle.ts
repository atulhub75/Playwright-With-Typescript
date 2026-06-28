import { Browser, chromium, Page } from "@playwright/test"

let page:Page;
(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    });

   let page= await browser.newPage();

   await page.goto('https://www.flipkart.com/');
   await page.locator('input[name="q"]').first().fill('macbook');
   await page.locator(`button[title='Search for Products, Brands and More'] svg`).first().click();

   // how to find svg element
   //*[name()='svg']
   //*[name()='svg' and @fill='none']
   //*[local-name()='svg']


})();