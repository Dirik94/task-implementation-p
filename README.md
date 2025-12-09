# 🎭 Swag Labs E2E Test Suite

A production-ready end-to-end test automation suite for the Swag Labs e-commerce demo using Playwright and TypeScript.

## What Gets Tested

Complete purchase flow:
1. ✅ Login with credentials
2. ✅ Add two items to cart (Backpack & Bike Light)
3. ✅ Verify items in cart
4. ✅ Remove one item (Bike Light)
5. ✅ Proceed to checkout
6. ✅ Fill checkout details
7. ✅ Complete order
8. ✅ Verify "THANK YOU FOR YOUR ORDER" message
9. ✅ Take screenshot of confirmation

## Quick Start

### Prerequisites
- Node.js v18+
- npm v9+

### Setup & Run
```bash
npm install
npx playwright install
npm test
npm run report
```

## Available Commands

```bash
npm test              # Run all tests (3 browsers)
npm run test:headed   # See browser while running
npm run test:debug    # Debug mode - pause at steps
npm run test:ui       # Interactive UI mode
npm run report        # View HTML report
```

## Project Structure

```
tests/
├── swaglabs.spec.ts           ← Main test
├── global-setup.ts            ← Authentication setup
├── pages/                     ← Page Objects
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/index.ts          ← Test fixtures
└── data/testData.ts           ← Test data
```

## Test Credentials

```
Username: standard_user
Password: secret_sauce
Website: https://www.saucedemo.com
```

## Key Features

✅ **Page Object Model** - Clean, maintainable test structure  
✅ **Global Authentication** - Login once, reuse across all tests  
✅ **Playwright Fixtures** - Pre-configured test setup  
✅ **TypeScript** - Type-safe, strict mode enabled  
✅ **Multi-browser** - Runs on Chromium, Firefox, WebKit  
✅ **HTML Reports** - Beautiful test reporting  

## Using with AI Assistants

### Install Playwright MCP
```bash
npm install -g @modelcontextprotocol/server-playwright
```

### VS Code Setup
1. Install "GitHub Copilot" extension
2. Install "Awesome Copilot" extension
3. Open any file in this project
4. Press `Cmd+I` (Mac) or `Ctrl+I` (Windows)

### Ask for New Tests
```
"Create a test for [feature] following COPILOT_INSTRUCTIONS.md"
```

The AI will generate code following your project standards automatically.

## Documentation

- **COPILOT_INSTRUCTIONS.md** - Guidelines for AI assistants
- **playwright.config.ts** - Test configuration
- **tsconfig.json** - TypeScript strict mode enabled

## Test Results

```
✓ 3 Tests Passing (100% success)
✓ 9 Test Steps
✓ 15+ Assertions
✓ ~3 seconds execution
✓ All 3 browsers (Chromium, Firefox, WebKit)
```

## Troubleshooting

**Tests timeout?**
- Check internet connection
- Ensure Saucedemo.com is accessible

**Element not found?**
- Run: `npm run test:headed` to see browser
- Check selector in page object

**Browser not found?**
- Run: `npx playwright install`

## Configuration

| Setting | Value |
|---------|-------|
| Framework | Playwright 1.57.0 |
| Language | TypeScript 5.3.0 |
| Timeout | 10 seconds |
| Parallel | Yes (4 workers) |
| Auth | Global setup ✓ |
| Report | HTML |

## Next Steps

1. Run tests: `npm test`
2. View report: `npm run report`
3. Read: `COPILOT_INSTRUCTIONS.md`
4. Add tests using AI assistant

---

**Status:** ✅ Production Ready  
**Last Updated:** December 2025
