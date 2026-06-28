import { Browser, chromium, Page } from "@playwright/test"

(async() => {
    let browser: Browser =await chromium.launch({
        headless:false,
        channel: 'chrome',
    })
    let page:Page= await browser.newPage();

    // await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    
    // await page.getByRole('img',{name:'naveenopencart'}).highlight();

    await page.goto('https://www.amazon.in/?ref=aisgw_intl_stripe_in');

    //await page.getByRole('img',{name:'Kitchen essentails'}).highlight();
    //await page.getByRole('link', { name: 'Samsung | Starting ₹' }).highlight();
    await page.getByRole('img').highlight();

   
})();