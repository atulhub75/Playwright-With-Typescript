import { Browser, chromium, Page } from "@playwright/test"

(async ()=>{
   let browser:Browser =await chromium.launch({
        headless:false,
        channel:'chrome'
    })

    let page:Page= await browser.newPage();

    await page.goto('https://orangehrm.com/contact-sales')

    await page.screenshot({path:'one.png'});
    await page.screenshot({path:'fullpage.png',fullPage:true});
    await page.screenshot({path:'./screenshots/mypic.png'});

    await page.screenshot({
        path:'./screenshots/random.png',
        clip:{x:0,y:0,width:800,height:8000}
    })

    let eleLogo= page.getByAltText('OrangeHRM Logo').first();
    eleLogo.screenshot({path:'./screenshots/logo.png'})

    // capture screenshot change type and quality
    page.screenshot({
        path:'./screenshots/demo.jpg',
        type:'jpeg',
        quality:80
    });

})();