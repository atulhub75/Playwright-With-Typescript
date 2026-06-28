import { test,expect } from "@playwright/test";


test.beforeAll(async () => {
   console.log('before All - server is setup');
})

test.beforeEach(async () => {
   console.log('before Each- user is log in');
})

test('home page test',async () => {
   console.log('this is home page test ');
})

test('search product  test',async () => {
   console.log('this is search product  test ');
})

test.afterAll(async () => {
   console.log('before Each- server stop test');
})

test.afterEach(async () => {
   console.log('After Each- user is log out');
})