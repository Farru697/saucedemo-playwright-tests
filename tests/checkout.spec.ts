import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// beforeEach runs before EVERY test in this file, like a pytest fixture.
// Every test here starts logged in, with no login code repeated.
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

// ROUND 1 (finished example): item shows up in the cart
test('added item appears in the cart', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await cartPage.open();
  await expect(cartPage.cartItems).toHaveCount(1);
});

// ROUND 2 (write yourself): remove an item
test("remove an item",async ({page}) =>{
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await cartPage.open();
  await cartPage.removeItem('sauce-labs-backpack');
  await expect(cartPage.cartItems).toHaveCount(0);
})
// Steps: add backpack, open cart, removeItem('sauce-labs-backpack'),
// check cartPage.cartItems has count 0


// ROUND 3 (write yourself): full checkout, the "happy path"
// Steps: add backpack, open cart, click cartPage.checkoutButton,
// create CheckoutPage, fillDetails('Sam', 'Test', 'AB1 2CD'), finish(),
// check checkoutPage.completeHeader has text 'Thank you for your order!'
test("full checkout the happy path",async ({page}) =>{
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await cartPage.open();
  await cartPage.checkoutButton.click();
  await checkoutPage.fillDetails('Sam','Test','AB1 2CD');
  await checkoutPage.finish();
  await expect(checkoutPage.completeHeader).toContainText('Thank you for your order!')
})


// ROUND 4 (write yourself): negative test
// Steps: add backpack, open cart, click checkout,
// fillDetails with an EMPTY first name: fillDetails('', 'Test', 'AB1 2CD')
// check checkoutPage.errorMessage contains text 'First Name is required'
test("negative test",async ({page}) =>{
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await cartPage.open();
  await cartPage.checkoutButton.click();
  await checkoutPage.fillDetails('', 'Test', 'AB1 2CD');
  await expect(checkoutPage.errorMessage).toContainText('First Name is required')
})

