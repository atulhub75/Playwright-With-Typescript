import { Browser, chromium, Page } from '@playwright/test';

//IIFE
(async () => {
    let browser:Browser =await chromium.launch({headless:false});
    let page: Page= await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    
    await page.getByRole('textbox',{name: 'First Name'}).fill('jhon');
    await page.getByRole('textbox',{name: 'Last Name'}).fill('smith');
    // textbox should have <lable> or <arial-lable>

    await page.getByRole('radio', {name: 'Yes'}).click();
    await page.getByRole('checkbox').click(); // avoid it because it don't have lable

    // link use link and name is link text
    //await page.getByRole('link',{name: 'Forgotten Password'}).click();

    // h1 to h6 header use heading role
    let header:String= await page.getByRole('heading',{name: 'Register Account'}).innerText();
    console.log(header);



})();