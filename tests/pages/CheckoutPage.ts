import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly thankYouMessage: Locator;
  private readonly confirmationMessage: Locator;
  private readonly firstNameSelector = 'input[data-test="firstName"]';
  private readonly thankYouSelector = 'h2.complete-header';

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator(this.firstNameSelector);
    this.lastNameInput = page.locator('input[data-test="lastName"]');
    this.postalCodeInput = page.locator('input[data-test="postalCode"]');
    this.continueButton = page.locator('input[data-test="continue"]');
    this.finishButton = page.locator('button[data-test="finish"]');
    this.thankYouMessage = page.locator(this.thankYouSelector);
    this.confirmationMessage = page.locator('.complete-text');
  }

  async fillCheckoutForm(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
    await this.waitForUrlChange(/.*checkout-step-two/);
  }

  async clickFinish(): Promise<void> {
    await this.finishButton.click();
    await this.waitForUrlChange(/.*checkout-complete/);
  }

  async getThankYouMessage(): Promise<string> {
    const text = await this.thankYouMessage.textContent();
    return text || '';
  }

  async getConfirmationMessage(): Promise<string> {
    const text = await this.confirmationMessage.textContent();
    return text || '';
  }

  async isCheckoutStepOneLoaded(): Promise<boolean> {
    return this.isElementVisible(this.firstNameSelector);
  }

  async isCheckoutCompleteLoaded(): Promise<boolean> {
    return this.isElementVisible(this.thankYouSelector);
  }
}
