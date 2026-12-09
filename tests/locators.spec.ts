import { test, expect } from '@playwright/test';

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

// ROUND 3 (write yourself): after login, add the backpack using its button name
test("add back to cart", async ({page})=>{
  await page.getByRole('button',{name: 'Login'}).click()
  await page.getByRole('button',{name:'Add to cart'}).first().click()
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
})
// Hint: the button text is "Add to cart". There are 6 of them, so pick the first with:
//   page.getByRole('button', { name: 'Add to cart' }).first()
// Then check the cart badge shows '1' using page.locator('.shopping_cart_badge')

// ROUND 4 (write yourself): the page title
test('the page title',async ({page})=>{
  await page.getByRole('button',{name:'Login'}).click()
  await expect(page.getByText('Products')).toBeVisible()
})
// After login, check page.getByText('Products') is visible
