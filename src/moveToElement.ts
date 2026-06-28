import { Browser, chromium, Page } from "@playwright/test"

(async ()=>{
    let browser:Browser = await chromium.launch({
        channel:'chrome',
        headless:false
    })

    let page:Page = await browser.newPage();

    // await page.goto('https://www.spicejet.com/');
    // await page.getByText('Add-ons',{exact:true}).hover();
    // await page.getByTestId('test-id-Senior Citizen Discount').click();

    //dragAndDrop
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
    let source= page.locator('#column-a');
    let target= page.locator('#column-b');

    await source.dragTo(target);

})();