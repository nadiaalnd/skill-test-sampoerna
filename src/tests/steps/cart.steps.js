import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { CartPage } from '../../pages/CartPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';

const { Given, When, Then, And } = createBdd();

Given('I am on the empty cart page', async ({ page }) => {
  await page.goto('/cart.html');
});

Given('I am on the cart page', async ({ page }) => {
  await page.goto('/cart.html');
});

Given('I have 3 items in the cart', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await page.goto('/inventory.html');
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');
  await inventoryPage.addProductToCart('Sauce Labs Onesie');
});

When('I click the cart icon', async ({ page }) => {
  await page.locator('.shopping_cart_link').click();
});

When('I click "Continue Shopping"', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.continueShopping();
});

When('I click "Checkout"', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.checkout();
});

When('I navigate to the detail page of {string}', async ({ page }, productName) => {
  const inventoryPage = new InventoryPage(page);
  await page.goto('/inventory.html');
  await inventoryPage.clickProductName(productName);
});

When('I click "Back to products"', async ({ page }) => {
  await page.locator('[data-test="back-to-products"]').click();
});

When('I reload the page', async ({ page }) => {
  await page.reload();
});

When('I remove {string} from the cart page', async ({ page }, productName) => {
  const cartPage = new CartPage(page);
  await cartPage.removeItem(productName);
});

Then('I should be on the cart page', async ({ page }) => {
  await expect(page).toHaveURL(/.*cart\.html/);
});

Then('the cart should be empty', async ({ page }) => {
  const cartPage = new CartPage(page);
  const count = await cartPage.getCartItemCount();
  expect(count).toBe(0);
});

Then('the cart should contain {int} items', async ({ page }, count) => {
  const cartPage = new CartPage(page);
  const actual = await cartPage.getCartItemCount();
  expect(actual).toBe(count);
});

Then('the {string} button should be visible', async ({ page }, buttonText) => {
  if (buttonText === 'Continue Shopping') {
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
  } else if (buttonText === 'Checkout') {
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  }
});
