import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  async waitForUrlChange(urlPattern: string | RegExp, timeout: number = 5000): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async waitForElement(selector: string, timeout: number = 5000): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  async isElementVisible(selector: string): Promise<boolean> {
    try {
      await this.waitForElement(selector, 2000);
      return true;
    } catch {
      return false;
    }
  }

  async takeScreenshot(filename: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${filename}.png`, fullPage: true });
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
