import { Browser, chromium, FrameLocator, Locator, Page } from "@playwright/test"

let page:Page;
(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    });

   let page= await browser.newPage();

   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

   //Psuedo Element
   //1. Psuedo Classes
   // ::Before, ::After
   // it has no html tag 

   let content= await page.evaluate(()=>{
   return window.getComputedStyle(
        document.querySelector('label[for="input-firstname"]')!,'::before').getPropertyValue('content');
   })

   console.log('content: '+content);
   

})();