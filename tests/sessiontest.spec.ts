import { test, expect } from '@playwright/test';

test.use({storageState: 'auth/session.json'});

test('session test',async ({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart');
    
    await page.waitForTimeout(5000);
})