import { BasePage } from './BasePage.js';

export class NavigationPage extends BasePage {
  constructor(page) {
    super(page);
    this.hamburgerButton = page.locator('#react-burger-menu-btn');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetAppStateLink = page.locator('#reset_sidebar_link');
    this.navMenu = page.locator('.bm-menu-wrap');
  }

  async openMenu() {
    await this.hamburgerButton.click();
    await this.navMenu.waitFor({ state: 'visible' });
  }

  async closeMenu() {
    await this.closeMenuButton.click();
    await this.navMenu.waitFor({ state: 'hidden' });
  }

  async clickAllItems() {
    await this.allItemsLink.click();
  }

  async clickAbout() {
    await this.aboutLink.click();
  }

  async clickLogout() {
    await this.logoutLink.click();
  }

  async clickResetAppState() {
    await this.resetAppStateLink.click();
  }

  async isMenuVisible() {
    return await this.navMenu.isVisible();
  }
}
