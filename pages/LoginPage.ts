import { Page, Locator } from '@playwright/test';

// A page object holds the locators and actions for ONE page.
// Tests call these actions and never touch locators directly.
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com');
  }

  // TODO (you): write login(username, password)
  // It should fill the username, fill the password, then click the login button.
  // Use the three locators above, for example: await this.usernameInput.fill(username);
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await  this.loginButton.click();
    // write the 3 lines here
  }
}
