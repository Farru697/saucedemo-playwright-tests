import { test, expect } from '@playwright/test';

// These tests check the login page itself, so they must NOT be logged in first.
test.describe('login page', () => {
  test('shows the login button', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});

// ROUND 1 (finished example): a group where every test starts logged in
test.describe('after login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test('products title is visible', async ({ page }) => {
    await expect(page.getByText('Products')).toBeVisible();
  });

  // ROUND 2 (write yourself): add the first item and check the cart badge shows '
  // 1
  test('add first item anf check badge shows 1', async ({page}) =>{
    await page.getByRole('button',{name: 'Add to cart'}).first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  })
  // The login is already done by beforeEach, so start straight from the click.

  // ROUND 3 (write yourself): check there are 6 items:
  test('check for 6 items', async ({page}) =>{
    await expect(page.locator('.inventory_item_name')).toHaveCount(6);
  })
  //   page.locator('.inventory_item_name') should have count 6

  // ROUND 4 (write yourself): sort by 'hilo' using page.locator('.product_sort_container').selectOption('hilo')
  // then check the first price text is '$49.99':
  test("sort by hilo and check first price 49.99",async ({page})=>{
    await page.locator('.product_sort_container').selectOption('hilo');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$49.99');
  })
  //   page.locator('.inventory_item_price').first() should have text '$49.99'
});
