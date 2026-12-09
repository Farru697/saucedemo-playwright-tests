import {test,expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage'

test.beforeEach(async ({page})=>{
    const loginPage= new LoginPage(page);
    await loginPage.goto()
    await loginPage.login('standard_user','secret_sauce')
})

test("sort by hilo",async ({page}) =>{
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getPrices();
    const expected = [...prices].sort((a,b) => b-a);
    expect(prices).toEqual(expected)
}) 