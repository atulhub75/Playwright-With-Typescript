import { test,expect,Page } from "@playwright/test";


test('title test',async ({page,browserName}) => {
    test.skip(browserName === 'firefox', 'featured is not supported on firefox');
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
   await expect(page).toHaveTitle('Account Login');

})

test('url test',async ({page}) => {
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
   await expect(page).toHaveURL(/.*account\/login.*/);

})

test('header is visible test',async ({page}) => {
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
   await expect(page.getByText('Returning Customer', { exact: true })).toBeVisible();

})