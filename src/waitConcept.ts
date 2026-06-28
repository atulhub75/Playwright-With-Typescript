import { Browser, chromium, Locator, Page } from "@playwright/test"

(async ()=>{
   let browser:Browser =await chromium.launch({
        headless:false,
        channel:'chrome'
    })

     let page=await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register')

    let firstName:Locator= page.locator('#input-firstname') // no error in case of wrong locator

    // action: then auto wait apply
    // click , fill, hover, textcontext

    //pw will follow this sequence
    //dom loaded on page
    // visible on page

    firstName.waitFor({state:'visible',timeout:5000})
    firstName.fill('pratiksha');

    //fill registration for and wait for message
    //page.locator('#regsuccessmsg').waitFor({timeout:4000,state:'visible'});
 

})();