import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('.inventory_item');
    this.inventoryItemNames = page.locator('.inventory_item_name');
    this.inventoryItemPrices = page.locator('.inventory_item_price');
    this.inventoryItemImages = page.locator('.inventory_item_img img');
  }

  async getPageTitleText() {
    return await this.pageTitle.textContent();
  }

  async getProductCount() {
    return await this.inventoryItems.count();
  }

  async getAllProductNames() {
    return await this.inventoryItemNames.allTextContents();
  }

  async getAllProductPrices() {
    const texts = await this.inventoryItemPrices.allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '')));
  }

  async getAllImageSrcs() {
    const images = await this.inventoryItemImages.all();
    const srcs = [];
    for (const img of images) {
      srcs.push(await img.getAttribute('src'));
    }
    return srcs;
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCart(productName) {
    const productItem = this.page.locator('.inventory_item', { hasText: productName });
    await productItem.locator('button').click();
  }

  async getProductButtonText(productName) {
    const productItem = this.page.locator('.inventory_item', { hasText: productName });
    return await productItem.locator('button').textContent();
  }

  async clickProductName(productName) {
    await this.page.locator('.inventory_item_name', { hasText: productName }).click();
  }

  async getCartBadgeCount() {
    if (await this.shoppingCartBadge.isVisible()) {
      return await this.shoppingCartBadge.textContent();
    }
    return '0';
  }

  async isCartBadgeVisible() {
    return await this.shoppingCartBadge.isVisible();
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }
}
