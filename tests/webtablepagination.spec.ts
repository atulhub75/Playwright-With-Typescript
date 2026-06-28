import { test,expect,Page } from "@playwright/test";


test('pagination test',async ({page}) => {
   await page.goto('https://selectorshub.com/xpath-practice-page/');

   while (true) {
     let eleVisible=await page.locator(`//td[text()='Hong Kong']`).isVisible();
     if(eleVisible){
        console.log('element is visible');
        await page.locator(`//td[text()='Hong Kong']/preceding-sibling::td/input[@type='checkbox']`).check();
        break;
     }
     let next= page.getByRole('link', { name: 'Next' });
     await next.click();
     if(await next.isDisabled()){
        console.log('last page reached');
        break;
     }
   }
   page.pause();
})

test('multiple selection  test',async ({page}) => {
   await page.goto('https://selectorshub.com/xpath-practice-page/');

   while (true) {
     let allEle=await page.locator(`//td[text()='India']/preceding-sibling::td/input[@type='checkbox']`).all();
     if(allEle.length >1){
     for(let e of allEle){
      await e.click();
     
     }
   }
   let next= page.getByRole('link', { name: 'Next' });
     await next.click();
     if(await next.isDisabled()){
        console.log('last page reached');
        break;
     }
   }
  // await page.pause();
})