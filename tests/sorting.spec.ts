import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

// ROUND 1 (finished example): price low to high
test('sort by price low to high', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortBy('lohi');

  const prices = await inventoryPage.getPrices();          // e.g. [7.99, 9.99, 15.99, ...]
  const expected = [...prices].sort((a, b) => a - b);       // a sorted copy
  expect(prices).toEqual(expected);                         // page order == sorted order
});

// ROUND 2 (fill the gap): price high to low
test('sort by price high to low', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortBy('hilo');

  const prices = await inventoryPage.getPrices();
  const expected = [...prices].sort((a, b) => b - a);      // b - a means biggest first
  expect(prices).toEqual(expected);
});

// ROUND 3 (write yourself): there are exactly 6 products
test('inventory to have count 6', async ({page})=> {
  const inventoryPage = new InventoryPage(page)
  await expect(inventoryPage.itemNames).toHaveCount(6);
}) 
  
// Hint: await expect(inventoryPage.itemNames).toHaveCount(___);


// ROUND 4 (write yourself): name Z to A
test('sort by name Z to A', async ({page}) =>{
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortBy('za');
  const names = await inventoryPage.itemNames.allTextContents()
  const expected = [...names].sort().reverse()
  expect(names).toEqual(expected);
})
// Steps: sortBy('za'), get names with: await inventoryPage.itemNames.allTextContents()
// make expected = [...names].sort().reverse()
// check names toEqual expected


// ROUND 5 (write yourself): cheapest item is first after 'lohi'
// Hint: prices[0] should be the smallest. Math.min(...prices) gives the smallest number.
test('cheapest items is first after lohi', async ({page}) => {
  const inventoryPage =  new InventoryPage(page)
  
  await inventoryPage.sortBy('lohi')
  const prices = await inventoryPage.getPrices();
  expect(prices[0]).toBe(Math.min(...prices));
});