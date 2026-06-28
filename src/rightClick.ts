import { Browser, chromium, FrameLocator, Page } from "@playwright/test"

(async ()=>{
    let browser:Browser = await chromium.launch({
        channel:'chrome',
        headless:false
    })

    let page:Page = await browser.newPage();

    // await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

    // await page.locator('span.context-menu-one ').click({button:'right'});
    // let option:string[]=await page.locator('ul.context-menu-list span').allInnerTexts();
    // console.log(option);

    // await page.getByText('Copy',{exact:true}).click();

    //double click

 await page.goto('https://api.jquery.com/dblclick/');
    let ele:FrameLocator = page.frameLocator('iframe');
    let box=ele.locator('div');
    //using  dbclick
   // await box.dblclick();

   await box.click({clickCount:2});
    

})();