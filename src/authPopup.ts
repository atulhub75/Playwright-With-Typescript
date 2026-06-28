import { Browser, chromium, Page } from "@playwright/test"

let page:Page;
(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    });

    // page=await browser.newPage();
   // basic auth pop up: username/password
   let context=await browser.newContext({
    httpCredentials:{
        username:'admin',
        password:'admin'
    }
   });

   page=await context.newPage();
   page.goto('https://the-internet.herokuapp.com/basic_auth');


   //simple way
//    let username='admin';
//    let password='admin';

//     page.goto(`https://${username}:${password}@the-internet.herokuapp.com/basic_auth`);
    
    
   

})();