import { Browser, chromium, Page } from '@playwright/test';

//IIFE
(async () => {
    let browser:Browser =await chromium.launch({headless:false});
    let page: Page= await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    
    // await page.getByAltText('naveenopencart').click();

    // await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');

    // await page.getByTestId('username-input').fill('test user');
    // // normal id cant't work only test id work

    //use title  title="naveenopencart"
    await page.getByTitle('naveenopencart').click();


})();