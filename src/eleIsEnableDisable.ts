import { Browser, chromium, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();

 await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
 
 let isenabled:boolean=await page.getByRole('radio',{name:'Yes'}).isEnabled();
 console.log(isenabled);

})();