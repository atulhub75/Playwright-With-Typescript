//1. approach using test block
import { test, expect } from '@playwright/test';

test('google test title',async ({page}) => {
    await page.goto('https://www.google.com');
    let title=await page.title();
    console.log('page title is:'+title);
    await expect(page).toHaveTitle('Google1');
})

test('google test url',async ({page}) => {
    await page.goto('https://www.google.com');
    let url= page.url();
    console.log('page title is:'+url);
})
