import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TEST_ITEMS } from '../data/testData';

export class CartPage extends BasePage {
  private readonly checkoutButton: Locator;
  private readonly inventoryItem = '[data-test="inventory-item"]';
  private readonly inventoryItemName = '[data-test="inventory-item-name"]';
  private readonly checkoutSelector = 'button[data-test="checkout"]';

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.locator(this.checkoutSelector);
  }

  async getCartItemNames(): Promise<string[]> {
    const items = await this.page.locator(this.inventoryItemName).allTextContents();
    return items;
  }

  async isItemInCart(itemName: string): Promise<boolean> {
    const items = await this.getCartItemNames();
    return items.some((item) => item.includes(itemName));
  }

  async removeItem(removeButtonSelector: string): Promise<void> {
    await this.page.locator(removeButtonSelector).click();
    await this.page.locator(this.inventoryItem).waitFor({ 
      state: 'attached', 
      timeout: 5000 
    });
  }
  async removeBikeLight(): Promise<void> {
    await this.removeItem(TEST_ITEMS.SAUCE_LABS_BIKE_LIGHT.removeButtonSelector);
  }

  async getCartItemCount(): Promise<number> {
    return this.page.locator(this.inventoryItem).count();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await this.waitForUrlChange(/.*checkout-step-one/);
  }

  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.checkoutSelector);
  }
}
