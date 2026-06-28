import { Browser, chromium, Locator, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();

 await page.goto('https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select');

 let pet:Locator=page.locator('#pet-select')

 await pet.selectOption('dog');
 

})();