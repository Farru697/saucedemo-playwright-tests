import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// ROUND 1 (finished example): same login test as before, now using the page object
test('valid user can log in (POM)', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);
});

// ROUND 2 (write yourself): wrong password shows an error
test("wrong password show error", async ({page}) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login("standard_user","secret_saucee");
  await expect(loginPage.errorMessage).toBeVisible();
});
// Steps: create LoginPage, goto, login with 'standard_user' and a wrong password,
// then check loginPage.errorMessage is visible:
//   await expect(loginPage.errorMessage).toBeVisible();

// ROUND 3 (write yourself): locked out user
// Username 'locked_out_user', password 'secret_sauce'.
// Check the error text contains 'locked out':
//   await expect(loginPage.errorMessage).toContainText('locked out');
test("Locked out user", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await expect(loginPage.errorMessage).toContainText("locked out");
});

// ROUND 4 (data driven): loop over several users
// const users = [ ['standard_user', true], ['locked_out_user', false] ];
// Hint: for (const [name, ok] of users) { test(`login as ${name}`, async ({ page }) => { ... }); }
const users: [string, boolean][] = [
  ['standard_user', true],
  ['locked_out_user', false],
];

for (const [name, shouldWork] of users) {
  test(`login as ${name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(name, 'secret_sauce');

    if (shouldWork) {
      await expect(page).toHaveURL(/inventory/);
    } else {
      await expect(loginPage.errorMessage).toBeVisible();
    }
  });
}
