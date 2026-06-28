import { Browser, chromium, Page } from '@playwright/test';

//IIFE
(async () => {
    let browser:Browser =await chromium.launch({headless:false});
    let page: Page= await browser.newPage();
    //await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    
    // await page.locator('#input-email').fill('play2026@gmail.com');
    // await page.locator('#input-password').fill('admin123');
    // await page.locator('//input[@value="Login"]').click();

    //let header: String |null =await page.getByText('My Account').first().textContent(); //1 st approach
    //let header: String |null =await page.getByText('My Account').nth(2).textContent(); // 2 approach

    // 3 xpath 
//    let header: String |null= await page.locator(`//h2[text()='My Account']`).textContent();
//     console.log(header);

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await page.getByPlaceholder('First Name').fill('atul');
    await page.getByPlaceholder('Last Name').fill('testing');

    await page.getByPlaceholder('E-Mail').highlight();



})();