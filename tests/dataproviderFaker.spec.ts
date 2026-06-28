import { test,expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

 
test(`registration test for single user from faker `,async ({page})=>{

    const firstName=faker.person.firstName();
    const lastName=faker.person.lastName();
    const email=faker.internet.email({firstName:'Auto'});
    const telephone=faker.phone.number({style:'national'});
    const password=faker.internet.password({length:20,memorable:true,pattern:/[A-Z]/ ,prefix:'Auto'});


    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await page.getByRole('textbox', { name: 'E-Mail' }).fill(email);
    await page.getByRole('textbox', { name: 'Telephone' }).fill(telephone);
    await page.getByRole('textbox', { name: 'Password' }).first().fill(password);
    await page.getByRole('textbox', { name: 'Password Confirm' }).fill(password);

    
    await page.getByRole('radio', { name: 'Yes', checked: false }).click();
    await page.locator(`//input[@name='agree']`).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Your Account Has Been Created!',{exact:true})).toBeVisible();
   
})


//=====================//

function generateUser() {
    return{
     firstName:faker.person.firstName(),
     lastName:faker.person.lastName(),
     email   : faker.internet.email({firstName:'Auto'}),
     telephone:faker.phone.number({style:'national'}),
     password:faker.internet.password({length:20,memorable:true,pattern:/[A-Z]/ ,prefix:'Auto'})

    };
}


test(`registration test for single user from faker utility `,async ({page})=>{

    let user=generateUser();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', { name: 'First Name' }).fill(user.firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(user.lastName);
    await page.getByRole('textbox', { name: 'E-Mail' }).fill(user.email);
    await page.getByRole('textbox', { name: 'Telephone' }).fill(user.telephone);
    await page.getByRole('textbox', { name: 'Password' }).first().fill(user.password);
    await page.getByRole('textbox', { name: 'Password Confirm' }).fill(user.password);
    
    await page.getByRole('radio', { name: 'Yes', checked: false }).click();
    await page.locator(`//input[@name='agree']`).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Your Account Has Been Created!',{exact:true})).toBeVisible();
   
})


// run multiple test cases with different set of data

let userCount=3;
for(let i=1;i<=userCount;i++){
    test(`registration test of ${i} user from faker `,async ({page})=>{

        let user={
            firstName:faker.person.firstName(),
     lastName:faker.person.lastName(),
     email   : faker.internet.email({firstName:'Auto'}),
     telephone:faker.phone.number({style:'national'}),
     password:faker.internet.password({length:20,memorable:true,pattern:/[A-Z]/ ,prefix:'Auto'})

        }
   
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', { name: 'First Name' }).fill(user.firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(user.lastName);
    await page.getByRole('textbox', { name: 'E-Mail' }).fill(user.email);
    await page.getByRole('textbox', { name: 'Telephone' }).fill(user.telephone);
    await page.getByRole('textbox', { name: 'Password' }).first().fill(user.password);
    await page.getByRole('textbox', { name: 'Password Confirm' }).fill(user.password);

    
    await page.getByRole('radio', { name: 'Yes', checked: false }).click();
    await page.locator(`//input[@name='agree']`).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Your Account Has Been Created!',{exact:true})).toBeVisible();
   
})

}

