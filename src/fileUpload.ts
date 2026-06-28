import { Browser, chromium, Page } from "@playwright/test"
//import { Buffer } from 'node:buffer';

let page:Page;
(async () => {
    let browser:Browser= await chromium.launch({
        headless:false,
        channel:'chrome'
    });

  
    // type=file attribute should be there for button
    page =await browser.newPage();
//    await  page.goto('https://practice.expandtesting.com/upload');
//     //attach the file
//     await page.locator('#fileInput').setInputFiles('C:\\Users\\ADMIN\\Downloads\\Form19.pdf');
//     await page.locator('#fileSubmit').click();


    //upload multiple file
    // type= file attribute must be there
    // make sure multile attribute will be there
    //    await  page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');
    //    await page.locator('#filesToUpload').setInputFiles([
    //      'C:\\Users\\ADMIN\\Downloads\\Form19.pdf',
    //     'C:\\Users\\ADMIN\\Downloads\\Jenkins.txt',
    //  ]
    //    );

       //you can create file dynamicaly without have file in workspace or in local macine
       // it us useful for testing when you don't want to maintain test data
       await  page.goto('https://practice.expandtesting.com/upload');
//     //attach the file
    // await page.locator('#fileInput').setInputFiles([{
    //     name:'resume.txt',
    //     mimeType: 'text/plain',
    //     buffer: Buffer.from('this is my test file')
       
    // }]);

    // await page.locator('#fileSubmit').click();


})();