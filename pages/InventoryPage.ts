import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');                    // text "Products"
    this.cartBadge = page.locator('.shopping_cart_badge');  // the number on the cart icon
    this.sortDropdown = page.locator('.product_sort_container');
    this.itemNames = page.locator('.inventory_item_name');   // ALL product names (6 of them)
    this.itemPrices = page.locator('.inventory_item_price'); // ALL prices, e.g. "$29.99"
  }

  async addToCart(productId: string) {
    // product buttons look like: #add-to-cart-sauce-labs-backpack
    await this.page.locator(`#add-to-cart-${productId}`).click();
  }

  // Dropdown option values: 'az', 'za', 'lohi' (price low-high), 'hilo' (price high-low)
  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  // Returns prices as numbers: "$29.99" -> 29.99
  async getPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '')));
  }
}
