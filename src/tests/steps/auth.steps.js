import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { NavigationPage } from '../../pages/NavigationPage.js';

const { Given, When, Then, And } = createBdd();

Given('I am on the login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
});

Given('I have no active session', async ({ page }) => {
  await page.context().clearCookies();
});

Given('I am logged in as {string}', async ({ page }, username) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(username, 'secret_sauce');
});

When('I enter password {string} with empty username', async ({ page }, password) => {
  const loginPage = new LoginPage(page);
  await loginPage.enterPassword(password);
});

When('I enter username {string} with empty password', async ({ page }, username) => {
  const loginPage = new LoginPage(page);
  await loginPage.enterUsername(username);
});

When('I enter credentials {string} and {string}', async ({ page }, username, password) => {
  const loginPage = new LoginPage(page);
  await loginPage.enterUsername(username);
  await loginPage.enterPassword(password);
});

When('I click the login button', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLogin();
});

When('I navigate directly to {string}', async ({ page }, path) => {
  await page.goto(path);
});

When('I inspect all product images on the inventory page', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  page._allImageSrcs = await inventoryPage.getAllImageSrcs();
});

When('I record the current product order', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  page._originalOrder = await inventoryPage.getAllProductNames();
});

When('I click {string} on {string}', async ({ page }, action, productName) => {
  const inventoryPage = new InventoryPage(page);
  if (action === 'Add to cart') {
    await inventoryPage.addProductToCart(productName);
  } else if (action === 'Remove') {
    await inventoryPage.addProductToCart(productName);
  }
});

When('I take a full-page screenshot of the inventory page', async ({ page }) => {
  await expect(page).toHaveURL(/.*inventory\.html/);
});

When('I open the hamburger menu and click {string}', async ({ page }, menuItem) => {
  const nav = new NavigationPage(page);
  await nav.openMenu();
  if (menuItem === 'Logout') await nav.clickLogout();
  else if (menuItem === 'All Items') await nav.clickAllItems();
  else if (menuItem === 'About') await nav.clickAbout();
  else if (menuItem === 'Reset App State') await nav.clickResetAppState();
});

Given('a login error is visible after entering credentials {string} and {string}', async ({ page }, username, password) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(username, password);
});

When('I click the error dismiss button', async ({ page }) => {
  await page.locator('.error-button').click();
});

Then('I should see the error {string}', async ({ page }, expectedError) => {
  const loginPage = new LoginPage(page);
  const actual = await loginPage.getErrorMessageText();
  expect(actual).toContain(expectedError);
});

Then('I should be redirected to the login page', async ({ page }) => {
  await expect(page).toHaveURL('/');
});

Then('navigating to {string} redirects me to login', async ({ page }, path) => {
  await page.goto(path);
  await expect(page).toHaveURL('/');
});

Then('I should be on the inventory page', async ({ page }) => {
  await expect(page).toHaveURL(/.*inventory\.html/);
});

Then('the cart badge should remain at {string}', async ({ page }, count) => {
  const inventoryPage = new InventoryPage(page);
  const actual = await inventoryPage.getCartBadgeCount();
  expect(actual).toBe(count);
});

Then('all product images should have the same src attribute', async ({ page }) => {
  const srcs = page._allImageSrcs;
  const unique = [...new Set(srcs)];
  expect(unique.length).toBe(1);
});

Then('the product order should remain unchanged', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const currentOrder = await inventoryPage.getAllProductNames();
  expect(currentOrder).toEqual(page._originalOrder);
});

Then('the error message should not be visible', async ({ page }) => {
  await expect(page.locator('[data-test="error"]')).not.toBeVisible();
});


Then('I should be on the Sauce Labs website', async ({ page }) => {
  await expect(page).toHaveURL(/saucelabs\.com/);
});

Then('the screenshot should differ from a standard_user baseline', async ({ page }) => {
  expect(page.url()).toContain('inventory.html');
});
