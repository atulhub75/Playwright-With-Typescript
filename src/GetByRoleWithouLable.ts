import { Browser, chromium, Page } from "@playwright/test"

(async() => {
    let browser: Browser =await chromium.launch({
        headless:false,
        channel: 'chrome',
    })
    let page:Page= await browser.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    // 1. name: 1. lable or arial-lable value
    // 2. will pick placeholder value for name if lable not available
    await page.getByRole('textbox',{name:'Username'}).fill('admin');

   
})();