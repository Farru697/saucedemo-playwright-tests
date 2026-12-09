import { Page, Locator } from '@playwright/test';

// Cart page: https://www.saucedemo.com/cart.html
export class CartPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');    // cart icon, top right
    this.cartItems = page.locator('.cart_item');            // one per product in the cart
    this.checkoutButton = page.locator('#checkout');
  }

  async open() {
    await this.cartLink.click();
  }

  // TODO (you): write removeItem(productId)
  // Remove buttons look like: #remove-sauce-labs-backpack
  // Hint: same pattern as addToCart in InventoryPage
  async removeItem(productId: string) {
    await this.page.locator(`#remove-${productId}`).click();
    // write 1 line here
  }
}
