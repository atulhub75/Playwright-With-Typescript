import { Browser, chromium, Locator, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();

//  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
 
// // capture all 16 footer link
// // out of 16 filer 1 element
// // case 1
// let footerEle:Locator =await page.locator('footer a');
// footerEle.filter({hasText: 'Privacy Policy', visible:true}).click();

// case 2 seach scenario
// await page.goto('https://www.google.com/');
// await page.locator(`[name='q']`).fill('selenium testing');
// await page.locator(`ul[role='listbox'] li div[role='option']`).filter({hasText:'course'}).click();

// case 3 flipkart
await page.goto('https://www.myntra.com/');
await page.locator(`input[placeholder='Search for products, brands and more']`).pressSequentially('mackbook');
await page.locator(`div[class=' desktop-autoSuggest desktop-showContent'] ul li[class='desktop-suggestion null']`).filter({hasText:'Macbook'}).click();

})();