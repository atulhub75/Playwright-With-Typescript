import { Browser, chromium, Page } from "@playwright/test"

(async() => {
    let browser: Browser =await chromium.launch({
        headless:false,
        channel: 'chrome',
    })
    let page:Page= await browser.newPage();

     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

     let name=await page.locator('#input-email').getAttribute('name');
     console.log(name);

     // we have to use inputValue() to get inter value in textbox
     await page.locator('#input-email').fill('play2026@gmail.com');
     let interValue=await page.locator('#input-email').inputValue();
     console.log(interValue);

   
})();