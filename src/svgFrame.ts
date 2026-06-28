import { Browser, chromium, FrameLocator, Locator, Page } from "@playwright/test"

let page:Page;
(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    });

   let page= await browser.newPage();

   await page.goto('https://petdiseasealerts.org/forecast-map#/',{waitUntil:'load'});
   await page.waitForTimeout(3000);

   let framEle:FrameLocator= page.frameLocator(`iframe[id*='map-instance']`);
   let allState:Locator[]= await framEle.locator(`//*[local-name()='svg']//*[name()='g' and @id='regions']/*[name()='g']`).all();
   console.log("total number of region:"+allState.length);

   for(let e of allState){
      let box=await e.boundingBox();
      if(box){
        await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
        await page.waitForTimeout(500);
      }

    let state= await e.getAttribute('id');
    console.log(state);
    await page.waitForTimeout(300);
   }



})();