import { Browser, chromium, Page } from "@playwright/test"

(async ()=>{
   let browser:Browser=await chromium.launch({
        channel:'chrome',
        headless:false
    });

    let page:Page=await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');

    //td[text()='John.Smith']//preceding-sibling::td/input[@type='checkbox']
    // await page.locator(`//td[text()='John.Smith']//preceding-sibling::td/input[@type='checkbox']`).click();
    // await page.locator(`//td[text()='Joe.Root']//preceding-sibling::td/input[@type='checkbox']`).click();
    
    // await selectUser(page,'Joe.Root');
    // await selectUser(page,'John.Smith');

   // await page.locator(`tr:has(td:text('John.Smith'))`).locator('td').first().click();

   //await selectUserwithHas(page,'Joe.Root');

//    let userData:String[]= await page.locator(`//td[text()='John.Smith']//following-sibling::td`).allInnerTexts();
//    console.log(userData);

  await userDataMethod(page,'John.Smith');

  //ciricinfo
  //a[@title='Abhishek Sharma']/ancestor::td/following-sibling::td/span/span

})();

async function selectUser(page:Page , username:String):Promise<void>{
    await page.locator(`//td[text()='${username}']//preceding-sibling::td/input[@type='checkbox']`).click();
}

async function selectUserwithHas(page:Page , username:String):Promise<void>{
        await page.locator(`tr:has(td:text('${username}'))`).locator('td').first().click();

}

async function userDataMethod(page:Page , username:String):Promise<void>{
   let userData:String[]= await page.locator(`//td[text()='${username}']//following-sibling::td`).allInnerTexts();
   console.log(userData);
}