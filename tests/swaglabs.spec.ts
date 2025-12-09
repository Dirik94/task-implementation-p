import { test, expect } from './fixtures/index';
import { TEST_ITEMS, CHECKOUT_DATA, EXPECTED_MESSAGES } from './data/testData';

test.describe('Feature: Complete Purchase Flow - Swag Labs', () => {
  test.describe('User Journey: Login and Shopping Cart Operations', () => {
    test('should complete full purchase flow from login to order confirmation', async ({
      inventoryPage,
      cartPage,
      checkoutPage,
      page,
    }) => {
      await test.step('Step 1: Navigate to inventory', async () => {
        await page.goto('inventory.html');
        const isInventoryLoaded = await inventoryPage.isLoaded();
        expect(isInventoryLoaded).toBe(true);
      });

      await test.step('Step 2: Add two items to cart', async () => {
        await inventoryPage.addBackpackToCart();
        let cartCount = await inventoryPage.getCartItemCount();
        expect(cartCount).toBe(1);

        await inventoryPage.addBikeLightToCart();
        cartCount = await inventoryPage.getCartItemCount();
        expect(cartCount).toBe(2);
      });

      await test.step('Step 3: Navigate to cart and verify items', async () => {
        await inventoryPage.goToCart();
        await expect(page).toHaveURL(/.*cart/);
        const isCartLoaded = await cartPage.isLoaded();
        expect(isCartLoaded).toBe(true);

        const backpackInCart = await cartPage.isItemInCart(TEST_ITEMS.SAUCE_LABS_BACKPACK.name);
        const bikeLightInCart = await cartPage.isItemInCart(TEST_ITEMS.SAUCE_LABS_BIKE_LIGHT.name);
        expect(backpackInCart).toBe(true);
        expect(bikeLightInCart).toBe(true);

        const itemCountInCart = await cartPage.getCartItemCount();
        expect(itemCountInCart).toBe(2);
      });

      await test.step('Step 4: Remove item from cart', async () => {
        await cartPage.removeBikeLight();

        const bikeLightAfterRemoval = await cartPage.isItemInCart(TEST_ITEMS.SAUCE_LABS_BIKE_LIGHT.name);
        const backpackAfterRemoval = await cartPage.isItemInCart(TEST_ITEMS.SAUCE_LABS_BACKPACK.name);
        expect(bikeLightAfterRemoval).toBe(false);
        expect(backpackAfterRemoval).toBe(true);

        const itemCountInCart = await cartPage.getCartItemCount();
        expect(itemCountInCart).toBe(1);
      });

      await test.step('Step 5: Proceed to checkout', async () => {
        await cartPage.proceedToCheckout();
        await expect(page).toHaveURL(/.*checkout-step-one/);
        const isCheckoutLoaded = await checkoutPage.isCheckoutStepOneLoaded();
        expect(isCheckoutLoaded).toBe(true);
      });

      await test.step('Step 6: Fill checkout information', async () => {
        const checkoutInfo = CHECKOUT_DATA;
        await checkoutPage.fillCheckoutForm(checkoutInfo.FIRST_NAME, checkoutInfo.LAST_NAME, checkoutInfo.POSTAL_CODE);
        await checkoutPage.clickContinue();
        await expect(page).toHaveURL(/.*checkout-step-two/);
      });

      await test.step('Step 7: Complete order and verify confirmation', async () => {
        await checkoutPage.clickFinish();
        await expect(page).toHaveURL(/.*checkout-complete/);
        const isCompletePageLoaded = await checkoutPage.isCheckoutCompleteLoaded();
        expect(isCompletePageLoaded).toBe(true);
      });

      await test.step('Step 8: Verify confirmation message', async () => {
        const thankYouText = await checkoutPage.getThankYouMessage();
        expect(thankYouText).toContain(EXPECTED_MESSAGES.THANK_YOU);

        const confirmationText = await checkoutPage.getConfirmationMessage();
        expect(confirmationText.length).toBeGreaterThan(0);
      });

      await test.step('Step 9: Take screenshot of confirmation page', async () => {
        await checkoutPage.takeScreenshot('order-confirmation');
        const currentUrl = await checkoutPage.getCurrentUrl();
        expect(currentUrl).toContain('checkout-complete');
      });
    });
  });
});
