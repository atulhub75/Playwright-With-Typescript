import { Browser, chromium, Page } from "@playwright/test"

(async ()=>{
   let browser:Browser =await chromium.launch({
        headless:false,
        channel:'chrome'
    })

    let page:Page= await browser.newPage();

    await page.goto('https://orangehrm.com/contact-sales')
    await page.locator('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll').click();
   
    let [newTab]= await Promise.all([
        page.waitForEvent('popup'),
        page.locator(`//a[contains(@href,'linkedin')]`).click()
    ]);

    await page.waitForTimeout(4000);
    console.log(await newTab.title());
    console.log(newTab.url());

    newTab.close();

    await page.bringToFront();
    console.log(await page.title());

    

})();