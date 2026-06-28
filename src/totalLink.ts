import { Browser, chromium, Locator, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();
 await page.goto('https://www.myntra.com/');

 let allLink:string[]=await page.locator('a[href]').allInnerTexts();
 console.log("all link :"+allLink.length);

 let allImg:Locator[]=await page.locator('//img[@src]').all();
 console.log("all image:"+allImg.length);

 for (let e of allImg) {
    console.log(await e.getAttribute('src'));
    
 }
 
 

})();