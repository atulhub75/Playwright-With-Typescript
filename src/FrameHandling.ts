import { Browser, chromium, FrameLocator, Locator, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();

//  await page.goto('https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/');

//  await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();

//  // then iframe loaded

//  let frameEle:FrameLocator=await page.frameLocator(`iframe[id*='frame-one']`);
//  frameEle.locator('#RESULT_TextField-1').fill('Atul Automation');

//  let text:String=await page.locator('h3.details__form-preview-title').innerText();
//  console.log(text);

 await page.goto('https://www.londonfreelance.org/courses/frames/index.html');

 let allframe:Locator[]=await page.locator('//frame').all();

 console.log('all frame:'+allframe.length);

 for(let ele of allframe){
  console.log(await ele.getAttribute('name'),":",   await ele.getAttribute('src'));
 }


})();