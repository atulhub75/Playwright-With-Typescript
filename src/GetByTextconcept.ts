import { Browser, chromium, Page } from "@playwright/test"

(async() => {
    let browser: Browser =await chromium.launch({
        headless:false,
        channel: 'chrome',
    })
    let page:Page= await browser.newPage();

     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    
    //await page.getByText('Register Account',{exact:true}).highlight();

    // locator+ hastext 
   // await page.locator('h1',{hasText:'Register Account'}).highlight();

   // using tag:text(value)
   await page.locator('h1:text("Register Account")').highlight();
    

   
})();