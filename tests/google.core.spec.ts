import { Browser, chromium, Page } from '@playwright/test';

//IIFE
(async () => {
    let browser:Browser =await chromium.launch({headless:false});
    let page: Page= await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    let title:string=await page.title();
    console.log('page title is:'+title);

    let url:string=page.url();
    console.log('page url :'+url);

    await page.close();
    await browser.close();

})();
