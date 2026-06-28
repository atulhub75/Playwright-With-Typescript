import { Browser, chromium, Locator, Page } from "@playwright/test";

(async()=>{
 let browser:Browser=await chromium.launch({
    headless:false,
    channel:'chrome',
 })

 let page:Page=await browser.newPage();

 await page.goto('https://naveenautomationlabs.com/opencart/ui/dropdowns.html');

//div[@class='select-trigger']//span[text()='Choose your preferred programming language']

// await page.locator(`//div[@class='select-trigger']//span[text()='Choose your preferred programming language']`).click();
//  await page.getByText('Java',{exact:true}).click();

//  await page.locator(`//div[@class='select-trigger']//span[text()='Choose your preferred web framework']`).click();
//  await page.getByText('Angular',{exact:true}).click();

//  await page.locator(`//div[@class='select-trigger']//span[text()='Select your experience level']`).click();
//  await page.getByText('Mid-level (4-6 years)').click();

await selectValue(page,'Choose your preferred programming language','Java');

})();

async function selectValue(page:Page,dropDownlable:String, value:String): Promise<void> {
 await  page.locator(`//div[@class='select-trigger']//span[text()='${dropDownlable}']`).click();
 await  page.getByText(`${value}`,{exact:true}).click();
}