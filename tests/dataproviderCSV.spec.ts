import { test,expect } from "@playwright/test";
import fs from 'fs';
import { parse } from 'csv/sync';

// schema type of registration data field
type regData={
    firstName: string,
    lastName: string,
    telephone: string,
    password: string,
    subscribeNewsletter: string,
}

 //let registrationdata:regData[]= JSON.parse(fs.readFileSync('./data/register.json','utf-8'));

 let fileContent= fs.readFileSync('./data/register.csv','utf-8');

  let registrationdata:regData[]= parse(fileContent,{
     columns:true,
     skip_empty_lines:true
  });

for(let data of registrationdata){
 
    test(`register test for ${data.firstName}`,async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', { name: 'First Name' }).fill(data.firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lastName);
    await page.getByRole('textbox', { name: 'E-Mail' }).fill(getRandomEmail());
    await page.getByRole('textbox', { name: 'Telephone' }).fill(data.telephone);
    await page.getByRole('textbox', { name: 'Password' }).first().fill(data.password);
    await page.getByRole('textbox', { name: 'Password Confirm' }).fill(data.password);

    if(data.subscribeNewsletter === 'Yes'){
        await page.getByRole('radio', { name: 'Yes', checked: false }).click();
    }
    else {
        await page.getByRole('radio', { name: 'No', checked: true }).click();
    };

    await page.locator(`//input[@name='agree']`).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Your Account Has Been Created!',{exact:true})).toBeVisible();
   
})

}

function getRandomEmail():string {
    let randomvalue=Math.random().toString(36).substring(2,9);
    return `auto_${randomvalue}@gmail.com`;
}