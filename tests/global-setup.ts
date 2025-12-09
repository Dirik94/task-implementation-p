import { chromium } from '@playwright/test';
import { SWAG_LABS, TEST_USERS } from './data/testData';

async function globalSetup(): Promise<void> {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(SWAG_LABS.LOGIN_URL);

  const testUser = TEST_USERS.STANDARD_USER;
  await page.locator('input[data-test="username"]').fill(testUser.username);
  await page.locator('input[data-test="password"]').fill(testUser.password);
  await page.locator('input[data-test="login-button"]').click();

  await page.waitForURL(/.*inventory/);
  await page.context().storageState({ path: 'auth.json' });

  await browser.close();
}

export default globalSetup;
