import { Browser, chromium, FrameLocator, Locator, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();

  await page.goto('https://selectorshub.com/iframe-scenario/');
let frame1:FrameLocator= page.frameLocator(`(//iframe[@id='pact1'])[1]`);
let frame2:FrameLocator= frame1.frameLocator(`(//iframe[@id='pact2'])[1]`);
let frame3:FrameLocator= frame2.frameLocator(`(//iframe[@id='pact3'])[1]`);

await frame1.locator('#inp_val').fill('test1');
await frame2.locator('#jex').fill('test2');
await frame3.locator('#glaf').fill('test3');



})();