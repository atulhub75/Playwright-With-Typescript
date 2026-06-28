import { Browser, chromium, Locator, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();

 await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

 let rightpanelele:string[]= await page.locator('a.list-group-item').allInnerTexts();
 console.log(rightpanelele.length);
 console.log(rightpanelele);

 // for of loop
 for(let e of rightpanelele){
    console.log(e);
    if(e === 'Forgotten Password'){
        await page.getByText(e).first().click();
        break;
    }
 }

 // for loop

 for(let i=0;i<rightpanelele.length;i++){
   console.log(rightpanelele[i]);
 }

 console.log('===============');
 // capture all footer link

 let footlink:Locator[]=await page.locator('footer a').all();
 console.log(footlink.length);

 let allfooterlink=[];

 for(let e of footlink){
   // console.log(await e.innerText());
   // console.log(await e.getAttribute('href'));
   let totallink:string =await e.innerText();
   allfooterlink.push(totallink);
 }

 console.log(allfooterlink.length);
 console.log(allfooterlink);
 
 

})();