import { Browser, chromium, Page } from "@playwright/test"

(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    })

    let page:Page=await browser.newPage();

    // Add an event listener at page level. running in background checking do we get any JS popup
    // if any popup coming dismiss it immidiatly
    page.on('dialog',async dialog => {
        console.log(dialog.message());
        await dialog.accept('Atul Test'); // accept the alert - click on ok
        //await dialog.accept();  //accept the alert - click -ok
        console.log(dialog.type());
        console.log('-------');
        
    })

    page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.getByText('Click for JS Alert').click();
    await page.getByText('Click for JS Confirm').click();
    await page.getByText('Click for JS Prompt').click();
    
    //alert--> ok
    // confirms are you sure -- ok or cancle
    // prompt: text field with ok oe cancle


})();