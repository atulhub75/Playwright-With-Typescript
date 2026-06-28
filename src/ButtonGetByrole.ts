import { Browser, chromium, Page } from "@playwright/test"

(async() => {
    let browser: Browser =await chromium.launch({
        headless:false,
        channel: 'chrome',
    })
    let page:Page= await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    await page.getByRole('link',{name:'Continue'}).highlight();
    await page.getByRole('button',{name:'Login'}).highlight();

    //input or button  --> role:button
    // link --> role:link


   
})();