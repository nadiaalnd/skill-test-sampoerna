import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage.js';

const { Given, When, Then, And } = createBdd();

When('I am on the inventory page', async ({ page }) => {
  await expect(page).toHaveURL(/.*inventory\.html/);
});

When('I sort products by {string}', async ({ page }, sortOption) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.sortBy(sortOption);
});

Given('I have added {string} to the cart', async ({ page }, productName) => {
  const inventoryPage = new InventoryPage(page);
  if (!page.url().includes('inventory')) {
    await page.goto('/inventory.html');
  }
  await inventoryPage.addProductToCart(productName);
});

Then('I should see exactly 6 product cards', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const count = await inventoryPage.getProductCount();
  expect(count).toBe(6);
});

Then('the first product should be {string}', async ({ page }, productName) => {
  const inventoryPage = new InventoryPage(page);
  const names = await inventoryPage.getAllProductNames();
  expect(names[0]).toBe(productName);
});

Then('the last product should be {string}', async ({ page }, productName) => {
  const inventoryPage = new InventoryPage(page);
  const names = await inventoryPage.getAllProductNames();
  expect(names[names.length - 1]).toBe(productName);
});

Then('product prices should be sorted in ascending order', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const prices = await inventoryPage.getAllProductPrices();
  for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
  }
});

Then('product prices should be sorted in descending order', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const prices = await inventoryPage.getAllProductPrices();
  for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
  }
});

Then('the cart badge should show {string}', async ({ page }, count) => {
  const inventoryPage = new InventoryPage(page);
  const actual = await inventoryPage.getCartBadgeCount();
  expect(actual).toBe(count);
});

Then('the cart badge should not be visible', async ({ page }) => {
  await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
});

Then('the button for {string} should show {string}', async ({ page }, productName, buttonText) => {
  const inventoryPage = new InventoryPage(page);
  const actual = await inventoryPage.getProductButtonText(productName);
  expect(actual.toLowerCase()).toContain(buttonText.toLowerCase());
});
