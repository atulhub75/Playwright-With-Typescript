import { Browser, chromium, Page } from "@playwright/test"

(async ()=>{
   let browser:Browser =await chromium.launch({
        headless:false,
        channel:'chrome'
    })

      let brCtx=await browser.newContext();
      let page=await brCtx.newPage();

    // create event listener for accept cookie button
    page.on('framenavigated',async()=>{
        let acceptCookieButton=page.locator('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll');
        if(await acceptCookieButton.isVisible()){
         await acceptCookieButton.click();
        }

    });

    await page.goto('https://orangehrm.com/contact-sales')
    let titleHRM= await page.title();
    
    await page.locator(`//a[contains(@href,'linkedin')]`).click();
    await page.locator(`//a[contains(@href,'facebook')]`).click();
    await page.locator(`//a[contains(@href,'youtube')]`).click();

    await page.waitForTimeout(4000);

   let allPages:Page[]=brCtx.pages(); //return all pages in context
   console.log('total number of windows:'+allPages.length);

   for(let pg of allPages){
    console.log(await pg.title());
    if(await pg.title() !== titleHRM){
        await pg.close();
    }
   }
 await page.bringToFront();
 console.log(await page.title());
  

})();