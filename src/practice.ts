import { Browser, chromium,Page } from "@playwright/test"

(async()=>{
    let browser:Browser=await chromium.launch({
        channel:'chrome',
        headless:false
    })


    let page:Page= await browser.newPage();
    await page.goto('https://www.google.com/');

    await page.locator(`[name='q']`).fill('java');
    await page.locator(`//div[@class='OBMEnb']/ul/li`).filter({hasText:'bike'}).click();

})();