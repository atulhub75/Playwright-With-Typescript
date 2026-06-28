import { Browser, chromium, Page } from "@playwright/test"

(async() => {
    let browser: Browser =await chromium.launch({
        headless:false,
        channel: 'chrome',
    })
    let page:Page= await browser.newPage();

    await page.goto('https://www.freshworks.com/');

    // h1 -> h6 :headers --heading
    let header:string= await page.getByRole('heading',{name:'Unified '}).innerText();
    console.log(header);

    //getByRole('heading',{name:'Unified Service Operations for the AI era'}) you can use partial name also
    // span, div, p --> get by role not applicable better to use locator or getbyText

    let secheader:string=await page.getByText('Freshworks provides').innerText();
    console.log(secheader);

    // h1 Unified --> level 1-6
    let levheader:string=await page.getByRole('heading',{name:'Unified' , level:1}).innerText();
    console.log(levheader);

})();