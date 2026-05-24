import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { NavigationPage } from '../../pages/NavigationPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';

const { Given, When, Then, And } = createBdd();

When('I open the hamburger menu', async ({ page }) => {
  const nav = new NavigationPage(page);
  await nav.openMenu();
});

When('I close the hamburger menu', async ({ page }) => {
  const nav = new NavigationPage(page);
  await nav.closeMenu();
});

Then('the menu should show {string}', async ({ page }, menuItem) => {
  await expect(page.locator('.bm-item-list')).toContainText(menuItem);
});

Then('the menu should not be visible', async ({ page }) => {
  const nav = new NavigationPage(page);
  const visible = await nav.isMenuVisible();
  expect(visible).toBe(false);
});
