import { test, expect } from '@playwright/test';

// These tests check the login itself, so they must NOT be logged in first.
test.describe('login page', () => {
  // ROUND 1 (finished examples): the same login, using user-facing locators
  test('login using getByPlaceholder and getByRole', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
  });

  // ROUND 2 (fill the gap): wrong password, using getByText for the error
  test('wrong password error found by text', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Username and password do not match')).toBeVisible();
  });
});

// Every test in this group starts already logged in.
test.describe('after login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  // ROUND 3 (write yourself): add the backpack using its button name
  test('add backpack to cart', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  // ROUND 4 (write yourself): the page title
  test('the page title', async ({ page }) => {
    await expect(page.getByText('Products')).toBeVisible();
  });
});
