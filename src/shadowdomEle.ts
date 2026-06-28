import { Browser, chromium, FrameLocator, Locator, Page } from "@playwright/test"

let page:Page;
(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    });

   let page= await browser.newPage();

   await page.goto('https://selectorshub.com/iframe-in-shadow-dom/');
   // without frame
   //await page.locator('#kils').fill('pratiksha');

   // in frame ele
   let frameEle= page.frameLocator('#pact1');
   frameEle.locator('#jex').fill('in the frame');

})();