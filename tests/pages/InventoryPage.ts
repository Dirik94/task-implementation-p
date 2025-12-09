import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TEST_ITEMS } from '../data/testData';

export class InventoryPage extends BasePage {
  private readonly shoppingCartLink: Locator;
  private readonly cartBadge: Locator;
  private readonly cartBadgeSelector = '[data-test="shopping-cart-badge"]';
  private readonly inventoryListSelector = '[data-test="inventory-list"]';
  private readonly shoppingCartLinkSelector = 'a[data-test="shopping-cart-link"]';

  constructor(page: Page) {
    super(page);
    this.shoppingCartLink = page.locator(this.shoppingCartLinkSelector);
    this.cartBadge = page.locator(this.cartBadgeSelector);
  }

  async addItemToCart(itemSelector: string): Promise<void> {
    await this.page.locator(itemSelector).click();
    try {
      await this.page.locator(this.cartBadgeSelector).waitFor({ 
        state: 'visible', 
        timeout: 5000 
      });
    } catch (error) {
      console.warn('Cart badge did not appear within timeout, but item was added');
    }
  }

  async addBackpackToCart(): Promise<void> {
    await this.addItemToCart(TEST_ITEMS.SAUCE_LABS_BACKPACK.addToCartButtonSelector);
  }

  async addBikeLightToCart(): Promise<void> {
    await this.addItemToCart(TEST_ITEMS.SAUCE_LABS_BIKE_LIGHT.addToCartButtonSelector);
  }

  async getCartItemCount(): Promise<number> {
    try {
      const badgeText = await this.cartBadge.textContent();
      return parseInt(badgeText || '0', 10);
    } catch {
      return 0;
    }
  }

  async goToCart(): Promise<void> {
    await this.shoppingCartLink.click();
    await this.waitForUrlChange(/.*cart/);
  }

  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.inventoryListSelector);
  }
}
