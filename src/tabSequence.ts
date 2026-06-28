import { Browser, chromium, FrameLocator, Page } from "@playwright/test"

(async ()=>{
    let browser:Browser = await chromium.launch({
        channel:'chrome',
        headless:false
    })

    let page:Page = await browser.newPage();


 await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator('#input-firstname').focus();
    await page.locator('#input-firstname').pressSequentially('testing',{delay:200});
    await page.keyboard.press('Tab');
    await page.keyboard.type('Automatio',{delay:200});
    await page.keyboard.press('Tab');
    await page.keyboard.type(getRandomEmail(),{delay:200});
    await page.keyboard.press('Tab');
    await page.keyboard.type('1936729816',{delay:200});
    await page.keyboard.press('Tab');
    await page.keyboard.type('admin123',{delay:200});
    await page.keyboard.press('Tab');
    await page.keyboard.type('admin123',{delay:200});
        await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
        await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');


    

})();

function getRandomEmail():string {
    return 'opencat' + Date.now().toString() + '@gmail.com';
}