import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { CheckoutPage } from '../../pages/CheckoutPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';

const { Given, When, Then, And } = createBdd();

Given('I am on the checkout step 1 page', async ({ page }) => {
  const cartPage = new CartPage(page);
  await page.goto('/cart.html');
  await cartPage.checkout();
});

Given('I have completed checkout step 1 with {string} and {string} and {string}', async ({ page }, firstName, lastName, zip) => {
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await page.goto('/cart.html');
  await cartPage.checkout();
  await checkoutPage.fillFirstName(firstName);
  await checkoutPage.fillLastName(lastName);
  await checkoutPage.fillPostalCode(zip);
  await checkoutPage.clickContinue();
});

Given('I have placed a complete order', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await page.goto('/inventory.html');
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await page.goto('/cart.html');
  await cartPage.checkout();
  await checkoutPage.fillFirstName('John');
  await checkoutPage.fillLastName('Doe');
  await checkoutPage.fillPostalCode('12345');
  await checkoutPage.clickContinue();
  await checkoutPage.clickFinish();
});

When('I fill checkout form with {string} and {string} and {string}', async ({ page }, firstName, lastName, zip) => {
  const checkoutPage = new CheckoutPage(page);
  if (firstName) await checkoutPage.fillFirstName(firstName);
  if (lastName) await checkoutPage.fillLastName(lastName);
  if (zip) await checkoutPage.fillPostalCode(zip);
});

When('I click "Continue" on checkout step 1', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.clickContinue();
});

When('I click "Cancel" on checkout step 1', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.clickCancel();
});

When('I click "Cancel" on checkout step 2', async ({ page }) => {
  await page.locator('[data-test="cancel"]').click();
});

When('I click "Finish" on checkout step 2', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.clickFinish();
});

When('I observe the price summary', async ({ page }) => {
  await expect(page.locator('.summary_subtotal_label')).toBeVisible();
});

When('I click "Back Home" on the confirmation page', async ({ page }) => {
  await page.locator('[data-test="back-to-products"]').click();
});

Then('I should be on the checkout step 1 page', async ({ page }) => {
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);
});

Then('I should be on the checkout step 2 page', async ({ page }) => {
  await expect(page).toHaveURL(/.*checkout-step-two\.html/);
});

Then('I should be on the order confirmation page', async ({ page }) => {
  await expect(page).toHaveURL(/.*checkout-complete\.html/);
});

Then('I should see checkout error {string}', async ({ page }, errorText) => {
  const actual = await page.locator('[data-test="error"]').textContent();
  expect(actual).toContain(errorText);
});

Then('the subtotal should be {float}', async ({ page }, expectedSubtotal) => {
  const checkoutPage = new CheckoutPage(page);
  const actual = await checkoutPage.getSubtotal();
  expect(actual).toBeCloseTo(expectedSubtotal, 2);
});

Then('the tax should be {float}', async ({ page }, expectedTax) => {
  const checkoutPage = new CheckoutPage(page);
  const actual = await checkoutPage.getTax();
  expect(actual).toBeCloseTo(expectedTax, 2);
});

Then('the total should be {float}', async ({ page }, expectedTotal) => {
  const checkoutPage = new CheckoutPage(page);
  const actual = await checkoutPage.getTotal();
  expect(actual).toBeCloseTo(expectedTotal, 2);
});

Then('the confirmation message should be {string}', async ({ page }, message) => {
  const checkoutPage = new CheckoutPage(page);
  const actual = await checkoutPage.getConfirmationHeader();
  expect(actual.trim()).toBe(message);
});

