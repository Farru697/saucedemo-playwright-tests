import { Page, Locator } from '@playwright/test';

// Checkout steps: your information -> overview -> complete
export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.finishButton = page.locator('#finish');
    this.completeHeader = page.locator('.complete-header');   // "Thank you for your order!"
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // TODO (you): write fillDetails(first, last, postcode)
  // It should fill the 3 fields, then click continue. 4 lines.
  async fillDetails(first: string, last: string, postcode: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postcode);
    await this.continueButton.click();
    // write 4 lines here
  }

  async finish() {
    await this.finishButton.click();
  }
}
