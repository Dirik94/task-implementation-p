# Copilot Instructions for Playwright Test Automation

## 🎯 Project Overview

This project is a test automation suite using **Playwright** with **TypeScript**, adhering to **ISTQB standards**, best practices for **Page Object Model (POM)**, and **Playwright fixtures** patterns.

---

## 📋 ISTQB Compliance & Testing Standards

### Test Principles
- **Independence**: Each test is independent and can run in any order
- **Non-Determinism**: Tests are deterministic and repeatable
- **Clarity**: Test names describe what is being tested and expected outcome
- **Coverage**: Follow the test pyramid (unit > integration > e2e)
- **Traceability**: Requirements are traceable to test cases

### Test Structure Pattern
```
[Component/Feature].[Scenario].[Expected Result]
Example: login.validCredentials.shouldNavigateToDashboard
```

### Test Categories
- **Smoke Tests**: Critical path validation (quick execution)
- **Functional Tests**: Feature-specific validation
- **Regression Tests**: Ensure no breaking changes
- **User Journey Tests**: End-to-end workflows

---

## 🏗️ TypeScript Standards

### Code Quality Requirements
1. **Strict Mode Enabled**: All TypeScript files use `"strict": true`
2. **No `any` Types**: Use specific types, never `any` unless absolutely necessary
3. **Const-First**: Use `const` by default, `let` when needed, never `var`
4. **Naming Conventions**:
   - Classes/Interfaces: `PascalCase` (e.g., `LoginPage`, `UserFixture`)
   - Functions/Methods: `camelCase` (e.g., `fillUsername`, `verifyLoginSuccess`)
   - Constants: `UPPER_SNAKE_CASE` (e.g., `TIMEOUT_MS`, `DEFAULT_USER`)
   - Booleans: prefix with `is`, `has`, `can` (e.g., `isVisible`, `hasError`)

### Type Safety
- Always define types for function parameters and return values
- Use interfaces for object shapes
- Use enums for fixed sets of values
- Avoid implicit `any` in function parameters

### Code Organization
```typescript
// 1. Imports
// 2. Types/Interfaces
// 3. Constants
// 4. Class/Function declaration
// 5. Exports
```

---

## 🎭 Page Object Model (POM) Pattern

### POM Principles
- **Encapsulation**: Hide implementation details from tests
- **Reusability**: Share common page interactions
- **Maintainability**: Update selectors in one place
- **Readability**: Tests read like specifications

### POM Structure

```
pages/
├── BasePage.ts          // Base class for shared functionality
├── LoginPage.ts         // Feature-specific page object
├── DashboardPage.ts
└── index.ts             // Export all pages
```

### BasePage Template

```typescript
import { Page, Locator } from '@playwright/test';

/**
 * Base page class providing common functionality for all pages
 * ISTQB: Supports test maintainability and reusability
 */
export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL path
   * @param path - URL path (relative or absolute)
   */
  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Wait for page to load (document ready state)
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get a locator by any selector
   */
  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout: number = 5000): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector: string): Promise<boolean> {
    try {
      await this.waitForElement(selector, 2000);
      return true;
    } catch {
      return false;
    }
  }
}
```

### Feature Page Object Template

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login Page Object
 * ISTQB: Encapsulates login functionality and selectors
 * Implements POM pattern for maintainability
 */
export class LoginPage extends BasePage {
  // Selectors as readonly private fields
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[data-test="username"]');
    this.passwordInput = page.locator('input[data-test="password"]');
    this.loginButton = page.locator('input[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Fill username field
   * @param username - Username to enter
   */
  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  /**
   * Fill password field
   * @param password - Password to enter
   */
  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Perform complete login action
   * @param username - User credentials
   * @param password - User password
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Verify error message is displayed
   * @returns true if error is visible
   */
  async hasErrorMessage(): Promise<boolean> {
    return this.isElementVisible(this.errorMessage.toString());
  }

  /**
   * Get error message text
   * @returns Error message text
   */
  async getErrorMessageText(): Promise<string> {
    return this.errorMessage.textContent() || '';
  }
}
```

---

## 🔧 Playwright Fixtures

### Fixture Purpose (ISTQB: Test Setup & Teardown)
- Provide consistent test environment
- Manage test data and dependencies
- Handle authentication and initialization
- Enable test isolation and repeatability

### Creating Custom Fixtures

```typescript
// fixtures/index.ts
import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

/**
 * Define custom fixtures for test automation
 * ISTQB: Ensures consistent test preconditions
 */
export type TestFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authenticatedPage: Page;
};

export const test = base.extend<TestFixtures>({
  /**
   * Fixture: loginPage - Initialized LoginPage for each test
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
    // Cleanup after test if needed
  },

  /**
   * Fixture: dashboardPage - Initialized DashboardPage for each test
   */
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  /**
   * Fixture: authenticatedPage - Page with pre-authenticated user
   * ISTQB: Reduces test setup time for dependent features
   */
  authenticatedPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.locator('input[data-test="username"]').fill('standard_user');
    await page.locator('input[data-test="password"]').fill('secret_sauce');
    await page.locator('input[data-test="login-button"]').click();
    await page.waitForLoadState('networkidle');
    await use(page);
  },
});

export { expect } from '@playwright/test';
```

### Using Fixtures in Tests

```typescript
import { test, expect } from '../fixtures/index';

test.describe('Login Feature', () => {
  /**
   * Test Case: Valid login with correct credentials
   * ISTQB: Positive test case for happy path
   */
  test('should login successfully with valid credentials', async ({ loginPage, page }) => {
    // Arrange: Test data
    const testUser = {
      username: 'standard_user',
      password: 'secret_sauce',
    };

    // Act: Perform login
    await loginPage.navigateTo('/login');
    await loginPage.login(testUser.username, testUser.password);

    // Assert: Verify success
    await expect(page).toHaveURL(/.*inventory/);
  });

  /**
   * Test Case: Login fails with invalid credentials
   * ISTQB: Negative test case for error handling
   */
  test('should display error with invalid credentials', async ({ loginPage }) => {
    // Arrange
    const invalidCredentials = {
      username: 'invalid_user',
      password: 'wrong_password',
    };

    // Act
    await loginPage.navigateTo('/login');
    await loginPage.login(invalidCredentials.username, invalidCredentials.password);

    // Assert
    const hasError = await loginPage.hasErrorMessage();
    expect(hasError).toBe(true);
  });

  /**
   * Test Case: Login with pre-authenticated fixture
   * ISTQB: Tests dependent features without repeating setup
   */
  test('should display user information when authenticated', async ({ authenticatedPage }) => {
    // Assert: User is authenticated and can access protected content
    await expect(authenticatedPage.locator('[data-test="inventory-list"]')).toBeVisible();
  });
});
```

---

## 📊 Test Naming & Organization

### Test Name Format
```typescript
test('[Feature] - [Scenario] - [Expected Result]', async () => {
  // Test implementation
});

// Examples:
test('Login - Valid Credentials - Should Navigate to Inventory', async () => {});
test('Cart - Add Item - Should Increase Item Count', async () => {});
test('Checkout - Invalid Address - Should Show Error Message', async () => {});
```

### Test Organization
```typescript
test.describe('Feature: User Authentication', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });

  test.describe('Scenario: Login', () => {
    test('should succeed with valid credentials', async () => {});
    test('should fail with invalid credentials', async () => {});
  });

  test.describe('Scenario: Logout', () => {
    test('should clear user session', async () => {});
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
  });
});
```

### Using test.step for Dependent Steps (ISTQB: Test Structure)
```typescript
/**
 * When test steps have dependencies, use test.step to organize them
 * ISTQB: Improves test readability and shows sequential workflow
 */
test('should complete workflow with dependent steps', async ({ page }) => {
  // Step 1: Initial setup
  await test.step('Step 1: Login to application', async () => {
    await loginPage.login(username, password);
    await expect(page).toHaveURL(/.*inventory/);
  });

  // Step 2: First action
  await test.step('Step 2: Add item to cart', async () => {
    await inventoryPage.addBackpackToCart();
    const count = await inventoryPage.getCartItemCount();
    expect(count).toBe(1);
  });

  // Step 3: Second action (depends on step 2)
  await test.step('Step 3: Navigate to cart', async () => {
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart/);
  });

  // Step 4: Verification (depends on step 3)
  await test.step('Step 4: Verify item in cart', async () => {
    const itemInCart = await cartPage.isItemInCart('Backpack');
    expect(itemInCart).toBe(true);
  });

  // Step 5: Remove item (depends on step 4)
  await test.step('Step 5: Remove item from cart', async () => {
    await cartPage.removeItem(selector);
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(0);
  });
});
```

#### Benefits of test.step
- **Clarity**: Shows logical workflow and dependencies
- **Traceability**: Each step is separately reported in test reports
- **Debugging**: Easier to identify which step failed
- **Documentation**: Steps act as test documentation
- **Organization**: Groups related assertions with actions

---

## ✅ Assertion Best Practices

### Assertions (ISTQB: Verification Points)
```typescript
import { expect } from '@playwright/test';

// Page/URL assertions
expect(page).toHaveURL('/dashboard');
expect(page).toHaveTitle('Dashboard');

// Element visibility
expect(element).toBeVisible();
expect(element).toBeHidden();
expect(element).toBeDisabled();

// Text content
expect(element).toContainText('Expected Text');
expect(element).toHaveText('Exact Text');

// Attributes
expect(element).toHaveAttribute('data-test', 'value');
expect(element).toHaveClass('active');

// Counts
expect(await page.locator('.item').count()).toBe(5);

// Custom matchers
expect(await element.boundingBox()).not.toBeNull();

// Custom assertions for complex scenarios
async function expectUserLoggedIn(page: Page): Promise<void> {
  await expect(page.locator('[data-test="user-menu"]')).toBeVisible();
  await expect(page.locator('[data-test="logout-button"]')).toBeVisible();
}
```

---

## 🔄 Best Practices Summary

### Do's ✅
- Use Page Object Model for all page interactions
- Use fixtures for common test setup
- Write descriptive test names following ISTQB conventions
- Keep tests independent and isolated
- Use data-test attributes when possible
- Group related tests with `test.describe()`
- Implement proper waits and retries
- Use TypeScript strict mode
- Document complex test logic with comments
- Use meaningful variable names

### Don'ts ❌
- Don't hardcode selectors in tests (use POM)
- Don't use `any` type in TypeScript
- Don't create test dependencies
- Don't use sleep/hard waits (use `waitFor`, `waitForLoadState`, `waitForSelector`, `waitForNavigation`)
- Don't skip assertions
- Don't create flaky tests with race conditions
- Don't mix test concerns (keep AAA pattern clear)
- Don't ignore error handling
- Don't use `page` directly when fixture is available

---

## ⏱️ Wait Strategies (ISTQB: Proper Synchronization)

### Hard Waits ❌ (Never Use)
```typescript
// ANTI-PATTERN: Creates flaky tests
await this.page.waitForTimeout(500);
await new Promise(resolve => setTimeout(resolve, 1000));
```

### Proper Wait Strategies ✅ (Always Use)

#### 1. Wait for Element Visibility
```typescript
// Wait for specific element to be visible
await this.page.locator('selector').waitFor({ state: 'visible', timeout: 5000 });

// Wait for element to be hidden
await this.page.locator('selector').waitFor({ state: 'hidden', timeout: 5000 });
```

#### 2. Wait for Page Load States
```typescript
// Wait for page to be fully loaded
await this.page.waitForLoadState('networkidle');
await this.page.waitForLoadState('domcontentloaded');

// Wait after navigation
await this.page.goto(url);
await this.page.waitForLoadState();
```

#### 3. Wait for URL/Navigation (Recommended for Page Changes)
```typescript
// Wait for URL change (MOST RELIABLE for navigation)
await this.page.waitForURL(/.*inventory/);

// Wait for specific URL pattern
await this.page.waitForURL('**/checkout-complete');

// Combined: Click and wait for URL
await this.clickButton.click();
await this.page.waitForURL(/.*success/);

// In BasePage helper method
async waitForUrlChange(urlPattern: string | RegExp, timeout: number = 5000): Promise<void> {
  await this.page.waitForURL(urlPattern, { timeout });
}

// Usage in page object
async goToCart(): Promise<void> {
  await this.cartLink.click();
  await this.waitForUrlChange(/.*cart/);  // More reliable than waitForPageLoad
}
```

#### 4. Wait for Specific Conditions
```typescript
// Wait for element count
await this.page.waitForFunction(() => {
  return document.querySelectorAll('.item').length === 2;
});

// Wait for element attribute
await this.page.locator('[data-test="cart-badge"]').locator('text=/2/').waitFor();
```

#### 5. In BasePage Helper Methods
```typescript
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
```

### Wait Strategy Examples by Scenario

#### Adding Item to Cart
```typescript
async addItemToCart(itemSelector: string): Promise<void> {
  // Click the button
  await this.page.locator(itemSelector).click();
  
  // Wait for cart badge to update (proper wait instead of hard wait)
  await this.page.locator('[data-test="shopping-cart-badge"]').waitFor({ 
    state: 'visible', 
    timeout: 5000 
  });
}
```

#### Navigation
```typescript
async goToCart(): Promise<void> {
  await this.shoppingCartLink.click();
  
  // Wait for new page to load instead of hard wait
  await this.page.waitForURL(/.*cart/);
  await this.page.waitForLoadState('networkidle');
}
```

#### Form Submission
```typescript
async submitForm(): Promise<void> {
  await this.submitButton.click();
  
  // Wait for success message instead of hard wait
  await this.page.locator('.success-message').waitFor({ state: 'visible' });
}
```

---

---

## 🚀 Running Tests

```bash
# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/login.spec.ts

# Run tests matching pattern
npx playwright test --grep "Login"

# Run in headed mode (browser visible)
npx playwright test --headed

# Run in debug mode
npx playwright test --debug

# View HTML report
npx playwright show-report
```

---

## 📝 Example Test Suite Structure

```
tests/
├── fixtures/
│   └── index.ts                    # Custom fixtures
├── pages/
│   ├── BasePage.ts                # Base page class
│   ├── LoginPage.ts               # Login page object
│   ├── DashboardPage.ts           # Dashboard page object
│   └── index.ts                   # Export pages
├── data/
│   └── testData.ts                # Test data constants
├── auth.spec.ts                   # Authentication tests
├── cart.spec.ts                   # Cart functionality tests
└── checkout.spec.ts               # Checkout flow tests
```

---

## 🔗 References

- [Playwright Documentation](https://playwright.dev)
- [ISTQB Glossary](https://www.istqb.org/certification-path-main/glossary.html)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

---

## 📌 Configuration

Project Configuration:
- **Framework**: Playwright with TypeScript
- **Test Location**: `tests/` directory
- **Base URL**: Set in `playwright.config.ts`
- **Reporters**: HTML, Default (console)
- **Retries**: 2 on CI, 0 locally
- **Workers**: 1 on CI, parallel locally
- **Trace**: On first retry

---

**Last Updated**: December 2025
**Standards**: ISTQB, Playwright Best Practices, TypeScript ESLint Configuration
