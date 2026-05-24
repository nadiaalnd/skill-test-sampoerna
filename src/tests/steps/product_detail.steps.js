import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { ProductDetailPage } from '../../pages/ProductDetailPage.js';

const { Given, When, Then, And } = createBdd();

Given('I am on the detail page for {string}', async ({ page }, productName) => {
  const inventoryPage = new InventoryPage(page);
  if (!page.url().includes('inventory.html')) {
    await page.goto('/inventory.html');
  }
  await inventoryPage.clickProductName(productName);
});

Given('I have added the product to cart from the detail page', async ({ page }) => {
  const detailPage = new ProductDetailPage(page);
  await detailPage.addToCart();
});

When('I click on the product name {string}', async ({ page }, productName) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.clickProductName(productName);
});

When('I click "Add to cart" on the detail page', async ({ page }) => {
  const detailPage = new ProductDetailPage(page);
  await detailPage.addToCart();
});

When('I click "Remove" on the detail page', async ({ page }) => {
  const detailPage = new ProductDetailPage(page);
  await detailPage.removeFromCart();
});


Then('I should be on the product detail page', async ({ page }) => {
  await expect(page).toHaveURL(/.*inventory-item\.html/);
});

Then('the URL should contain {string}', async ({ page }, urlPart) => {
  await expect(page).toHaveURL(new RegExp(urlPart.replace('.', '\\.').replace('?', '\\?')));
});

Then('the product name should be {string}', async ({ page }, expectedName) => {
  const detailPage = new ProductDetailPage(page);
  const actual = await detailPage.getProductName();
  expect(actual.trim()).toBe(expectedName);
});

Then('the product price should be {string}', async ({ page }, expectedPrice) => {
  const detailPage = new ProductDetailPage(page);
  const actual = await detailPage.getProductPrice();
  expect(actual.trim()).toBe(expectedPrice);
});

Then('the product image should be visible', async ({ page }) => {
  await expect(page.locator('.inventory_details_img')).toBeVisible();
});

Then('the action button on detail page should show {string}', async ({ page }, buttonText) => {
  const detailPage = new ProductDetailPage(page);
  const actual = await detailPage.getActionButtonText();
  expect(actual.toLowerCase()).toContain(buttonText.toLowerCase());
});

Then('the {string} link should be visible', async ({ page }, linkText) => {
  await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
});
