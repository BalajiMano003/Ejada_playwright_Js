# Sauce Demo Test Automation Framework

A comprehensive, production-ready test automation framework for the [Sauce Demo](https://www.saucedemo.com/) web application using **Playwright** with **JavaScript** and the **Page Object Model (POM)** design pattern.

---

## 🎯 Features

✅ **Cross-Browser Testing** - Chrome and Firefox support  
✅ **Parallel Test Execution** - Run tests concurrently for faster feedback  
✅ **Page Object Model** - Clean, maintainable, and scalable architecture  
✅ **Comprehensive Test Scenarios** - Login, inventory, cart, and checkout flows  
✅ **HTML Reports** - Built-in HTML reporting with screenshots and videos  
✅ **Error Handling** - Robust error messages and validation  
✅ **Full Checkout Flow** - Complete order scenario testing  
✅ **Multi-User Testing** - Tests for different user types (standard, problem, locked out)  

---

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **Git** (optional, for cloning the repository)

---

## 🚀 Installation

### 1. Clone or Download the Repository

```bash
git clone <repository-url>
cd PlaywrightProject
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` - Playwright testing framework
- `@types/node` - TypeScript type definitions

---

## 📁 Project Structure

```
PlaywrightProject/
├── src/
│   └── pages/
│       ├── BasePage.js           # Base class for all page objects
│       ├── LoginPage.js          # Login page POM
│       ├── InventoryPage.js      # Products/Inventory page POM
│       ├── CartPage.js           # Shopping cart page POM
│       └── CheckoutPage.js       # Checkout pages POM
├── tests/
│   ├── login.spec.js             # Login test scenarios
│   └── order.spec.js             # Order/checkout test scenarios
├── test-results/                 # Generated test reports
├── package.json                  # Project dependencies
├── playwright.config.js          # Playwright configuration
├── README.md                     # This file
└── .gitignore                    # Git ignore file
```

---

## ⚙️ Configuration

### Playwright Configuration (`playwright.config.js`)

The configuration includes:

- **Test Directory**: `./tests`
- **Parallel Execution**: Enabled by default (`fullyParallel: true`)
- **Browsers**: Chromium and Firefox
- **Timeout**: 30 seconds per test, 10 minutes global
- **Reporters**: HTML, List, JUnit XML
- **Artifacts**: Screenshots and videos on failure
- **Trace**: Enabled on first retry
- **Base URL**: `https://www.saucedemo.com`

#### Key Configuration Options

```javascript
// Disable parallel execution (if needed)
fullyParallel: false

// Run tests sequentially on CI
workers: process.env.CI ? 1 : undefined

// Adjust timeout per test
timeout: 60 * 1000 // 60 seconds
```

---

## 🧪 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests on Specific Browser

**Chrome only:**
```bash
npm run test:chrome
```

**Firefox only:**
```bash
npm run test:firefox
```

**Both browsers:**
```bash
npm run test:both
```

### Run Specific Test File

**Login tests:**
```bash
npm run test:login
```

**Order tests:**
```bash
npm run test:order
```

### Run Tests in Different Modes

**Headed Mode** (browser window visible):
```bash
npm run test:headed
```

**Debug Mode** (step-by-step debugging):
```bash
npm run test:debug
```

**UI Mode** (interactive test UI):
```bash
npm run test:ui
```

### View Test Reports

**Playwright HTML Report** (after running tests):
```bash
npm run test:report
```
Opens interactive HTML report at `test-results/index.html`

**Allure Report** (professional format - requires Java):
```bash
npm run allure:report
```
Generates and opens professional Allure report at `allure-report/index.html`

**View Existing Allure Report:**
```bash
allure open allure-report
```

### Cleanup

Remove test results and reports:
```bash
npm run clean                    # Clean Playwright reports
npm run allure:clean             # Clean Allure reports
```

---

## 🧩 Page Object Model Architecture

### BasePage (`src/pages/BasePage.js`)

The foundation class providing common utilities:

```javascript
- goto(url)                      // Navigate to URL
- fillInput(selector, text)      // Fill input field
- click(selector)                // Click element
- getText(selector)              // Get element text
- isElementVisible(selector)     // Check visibility
- waitForElement(selector)       // Wait for element
- getCurrentUrl()                // Get current URL
- getPageTitle()                 // Get page title
- waitForNavigation()            // Wait for navigation
- reload()                       // Reload page
- getElementCount(selector)      // Count elements
- elementContainsText()          // Verify text
- takeScreenshot(fileName)       // Capture screenshot
- clearInput(selector)           // Clear input field
- pressKey(selector, key)        // Press keyboard key
```

### LoginPage (`src/pages/LoginPage.js`)

Login-specific actions and verifications:

```javascript
// Main Actions
- navigateToLogin()              // Go to login page
- enterUsername(username)        // Enter username
- enterPassword(password)        // Enter password
- clickLoginButton()             // Click login
- login(username, password)      // Complete login flow

// Verifications
- isLoginPageDisplayed()         // Verify login page visible
- getErrorMessage()              // Get error text
- isErrorDisplayed()             // Check error visibility
- verifyErrorMessage(text)       // Verify error contains text

// Utilities
- getUsernameValue()             // Get username input value
- getPasswordValue()             // Get password input value
- clearUsername()                // Clear username field
- clearPassword()                // Clear password field
```

### InventoryPage (`src/pages/InventoryPage.js`)

Product listing and cart operations:

```javascript
// Page Checks
- isInventoryPageLoaded()        // Verify inventory page loaded
- getPageTitleText()             // Get page title

// Product Operations
- getAllProductNames()           // Get all product names
- getProductCount()              // Get number of products
- addProductToCartByIndex(i)     // Add product by position
- addProductToCartByName(name)   // Add product by name
- removeProductFromCartByIndex(i) // Remove product by position
- sortProducts(option)           // Sort products
- getProductPriceByIndex(i)      // Get product price
- getProductInfoByIndex(i)       // Get complete product info

// Cart Operations
- getCartItemCount()             // Get items in cart
- clickCartIcon()                // Go to cart page

// Navigation
- logout()                       // Logout user
```

### CartPage (`src/pages/CartPage.js`)

Shopping cart page operations:

```javascript
// Page Checks
- isCartPageLoaded()             // Verify cart page loaded
- isCartEmpty()                  // Check if cart empty

// Item Operations
- getCartItemCount()             // Get number of items
- getAllCartItemNames()          // Get all item names
- getAllCartItemPrices()         // Get all item prices
- getCartItemQuantity(i)         // Get item quantity
- getCartItemInfoByIndex(i)      // Get complete item info
- removeItemByIndex(i)           // Remove item by position
- removeItemByName(name)         // Remove item by name
- isItemInCart(name)             // Check if item in cart

// Navigation
- clickContinueShopping()        // Go back to shopping
- clickCheckout()                // Go to checkout
```

### CheckoutPage (`src/pages/CheckoutPage.js`)

Checkout flow operations across all steps:

```javascript
// Step One - Shipping Info
- isCheckoutStepOneLoaded()      // Verify step one page
- enterFirstName(name)           // Enter first name
- enterLastName(name)            // Enter last name
- enterPostalCode(code)          // Enter postal code
- fillCheckoutInfo(f,l,p)        // Fill all info
- clickContinue()                // Continue to step two
- getErrorMessage()              // Get error text
- isErrorDisplayed()             // Check error visibility

// Step Two - Order Review
- isCheckoutStepTwoLoaded()      // Verify step two page
- getCheckoutCartItems()         // Get order items
- getCheckoutCartItemCount()     // Get item count
- getItemTotal()                 // Get subtotal
- getTaxAmount()                 // Get tax
- getTotalPrice()                // Get total price
- clickFinish()                  // Complete order

// Completion
- isCheckoutCompleteLoaded()     // Verify completion page
- getCompletionHeaderText()      // Get success header
- getCompletionMessageText()     // Get success message
```

---

## 🧪 Test Scenarios

### Login Tests (`tests/login.spec.js`)

**Valid Credentials Tests:**
- ✅ Login with standard_user
- ✅ Login with problem_user
- ✅ Login with performance_glitch_user

**Invalid Credentials Tests:**
- ✅ Error with invalid username
- ✅ Error with invalid password
- ✅ Error with both invalid

**Empty Fields Tests:**
- ✅ Error when username empty
- ✅ Error when password empty
- ✅ Error when both empty

**Locked Out User Tests:**
- ✅ Error for locked_out_user

**Login UI Tests:**
- ✅ Display of login elements
- ✅ Clear username field
- ✅ Clear password field

### Order Tests (`tests/order.spec.js`)

**Complete Order Flow:**
- ✅ Complete order with single product
- ✅ Validate checkout information
- ✅ Handle missing first name
- ✅ Handle missing last name
- ✅ Handle missing postal code

**Cart Operations:**
- ✅ Add multiple products
- ✅ Remove product from inventory page
- ✅ Remove product from cart page
- ✅ Continue shopping from cart

**Product Listing:**
- ✅ Display all products
- ✅ Add product by name
- ✅ Sort products (A-Z, Price)

**Checkout Price Verification:**
- ✅ Verify product price consistency

---

## 🔑 Test Credentials

### Available Test Users

| Username | Password | Description |
|----------|----------|-------------|
| `standard_user` | `secret_sauce` | Standard user with normal behavior |
| `problem_user` | `secret_sauce` | User with UI issues (sorting, etc.) |
| `performance_glitch_user` | `secret_sauce` | Simulates slow/glitchy behavior |
| `locked_out_user` | `secret_sauce` | Account locked - login fails |

---

## 📊 Test Reports

The framework generates **multiple report formats** for comprehensive test visibility:

### 1. HTML Report (Playwright Built-in)
- **Location**: `test-results/`
- **File**: `index.html`
- **Command**: `npm run test:report`
- **Contains**: 
  - ✅ Pass/fail stats
  - ✅ Test duration
  - ✅ Screenshots on failure
  - ✅ Video recordings on failure
  - ✅ Trace logs for debugging

### 2. Allure Report (Professional Format - Like Extent)
- **Location**: `allure-report/`
- **Command**: `npm run allure:report`
- **Features**:
  - 📊 Interactive dashboards with charts
  - 📈 Test statistics and trends
  - 🏷️ Labels and categorization
  - 📸 Attachments (screenshots, logs)
  - ⏱️ Test duration analytics
  - 🔗 Test history tracking
  - 📋 Detailed test timelines

#### Allure Report Setup
Allure Reports require Java Runtime Environment (JRE) installed on your system:

1. **Install Allure** (Windows):
   ```bash
   # Using Scoop
   scoop install allure
   
   # Or using Chocolatey
   choco install allure
   
   # Or download from: https://repo.maven.apache.org/maven2/io/qameta/allure/allure-commandline/
   ```

2. **Run Tests and Generate Allure Report**:
   ```bash
   npm run allure:report
   ```
   This will:
   - Execute all tests
   - Generate Allure results in `allure-results/`
   - Create HTML report in `allure-report/`
   - Automatically open the report in your browser

3. **View Existing Allure Report**:
   ```bash
   allure open allure-report
   ```

4. **Clean Allure Data**:
   ```bash
   npm run allure:clean
   ```

### 3. JUnit Report
- **Location**: `test-results/junit.xml`
- **Use**: Integration with CI/CD pipelines (Jenkins, GitLab CI, GitHub Actions)
- **Format**: XML for third-party tools

### 4. Console Output
- Real-time test names and results
- Execution time per test
- Summary statistics
- Pass/fail counts

---

## 🔍 Debugging

### Debug Mode
```bash
npm run test:debug
```
Launches Playwright Inspector for step-by-step debugging.

### UI Mode
```bash
npm run test:ui
```
Interactive test interface for visual debugging.

### View Traces
Traces are automatically generated on first retry. View them in the HTML report.

### Video Recordings
- Videos of failed tests are saved in `test-results/`
- Enable/disable in `playwright.config.js`

### Screenshots
- Automatic screenshots on failure
- Stored in test-results directory

---

## ✅ Best Practices

### 1. **Page Object Model Usage**

```javascript
// ❌ Don't: Hard-coded selectors in tests
test('bad example', async ({ page }) => {
  await page.fill('[data-test="username"]', 'user');
  await page.fill('[data-test="password"]', 'pass');
  await page.click('[data-test="login-button"]');
});

// ✅ Do: Use page objects
test('good example', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('user', 'pass');
});
```

### 2. **Use beforeEach for Setup**

```javascript
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login('standard_user', 'secret_sauce');
});
```

### 3. **Meaningful Assertions**

```javascript
// ✅ Clear assertions
expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);
expect(await cartPage.getCartItemCount()).toBe(1);
```

### 4. **Error Messages**

```javascript
// ✅ Descriptive error messages
const errorMsg = await loginPage.getErrorMessage();
expect(errorMsg).toContain('Username and password do not match');
```

### 5. **Avoid Hard Sleeps**

```javascript
// ❌ Avoid
await page.waitForTimeout(5000);

// ✅ Do: Use explicit waits
await loginPage.waitForElement(selector);
```

### 6. **Test Independence**

- Each test should be independent
- Use `beforeEach` for setup
- Use `afterEach` for cleanup if needed
- Don't depend on test execution order

---

## 🐛 Troubleshooting

### Issue: Tests Fail with "Element Not Found"

**Solution:**
- Check if selectors are correct
- Wait for element with `waitForElement()`
- Increase timeout in `playwright.config.js`

```javascript
await checkoutPage.waitForElement(selector, 10000); // 10 seconds
```

### Issue: Tests Timeout

**Solution:**
- Increase timeout for specific test:
  ```javascript
  test('slow test', async ({ page }) => {
    test.setTimeout(60 * 1000); // 60 seconds
    // test code
  });
  ```

- Or increase globally in config:
  ```javascript
  timeout: 60 * 1000
  ```

### Issue: Cross-Browser Tests Fail

**Solution:**
- Run on single browser first:
  ```bash
  npm run test:chrome
  ```
- Check browser-specific issues
- Review screenshots in HTML report

### Issue: Tests Pass Locally but Fail in CI

**Solution:**
- Check environment variables
- Verify baseURL is set correctly
- Add retries in CI config:
  ```javascript
  retries: process.env.CI ? 2 : 0
  ```

### Issue: Screenshots/Videos Not Appearing

**Solution:**
- Ensure only-on-failure is set:
  ```javascript
  screenshot: 'only-on-failure',
  video: 'retain-on-failure'
  ```

### Issue: Out of Memory on Parallel Execution

**Solution:**
- Reduce workers in `playwright.config.js`:
  ```javascript
  workers: 2 // Default is CPU count
  ```

---

## 📚 Useful Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model Guide](https://playwright.dev/docs/pom)
- [Sauce Demo](https://www.saucedemo.com/)
- [Test Reporting](https://playwright.dev/docs/test-reporters)

---

## 📝 Example Test Run

### Running Tests

```bash
$ npm test

> saucedemo-playwright-framework@1.0.0 test
> playwright test

Running 48 tests using 4 workers
  ✓ Sauce Demo Login Tests - Valid Credentials Tests - should login with valid credentials - standard_user (2.5s)
  ✓ Sauce Demo Login Tests - Valid Credentials Tests - should login with valid credentials - problem_user (2.4s)
  ✓ Sauce Demo Login Tests - Valid Credentials Tests - should login with valid credentials - performance_glitch_user (2.6s)
  ✓ Sauce Demo Login Tests - Invalid Credentials Tests - should show error with invalid username (1.8s)
  ✓ Sauce Demo Login Tests - Invalid Credentials Tests - should show error with invalid password (1.7s)
  ✓ Sauce Demo Login Tests - Invalid Credentials Tests - should show error with both invalid username and password (1.8s)
  ✓ Sauce Demo Login Tests - Empty Fields Tests - should show error when username is empty (1.6s)
  ✓ Sauce Demo Login Tests - Empty Fields Tests - should show error when password is empty (1.7s)
  ✓ Sauce Demo Login Tests - Empty Fields Tests - should show error when both username and password are empty (1.6s)
  ✓ Sauce Demo Login Tests - Locked Out User Tests - should show error for locked_out_user (1.6s)
  ✓ Sauce Demo Login Tests - Login UI Tests - should display login page elements (1.5s)
  ✓ Sauce Demo Login Tests - Login UI Tests - should clear username field (1.6s)
  ✓ Sauce Demo Login Tests - Login UI Tests - should clear password field (1.6s)
  ... (35 more tests)

48 passed (1m 45s)

To open last HTML report run:
  npx playwright show-report
```

### Viewing Reports

**1. Playwright HTML Report:**
```bash
$ npm run test:report
```
Opens browser to `test-results/index.html` with:
- Interactive test dashboard
- Screenshots of failures
- Video recordings of failed tests
- Detailed trace logs
- Test execution timeline

**2. Allure Professional Report:**
```bash
$ npm run allure:report
```
Generates comprehensive report with:
- Test execution statistics and charts
- Trend analysis over time
- Test categorization and filtering
- Attachments and logs
- Historical data tracking
- Opens automatically in browser at `allure-report/index.html`

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Create a new branch
2. Make your changes
3. Add tests for new features
4. Ensure all tests pass
5. Submit a pull request

---

## 📄 License

This project is licensed under the ISC License.

---

## 👤 Author

Created as a comprehensive test automation framework for the Sauce Demo web application.

---

## ❓ FAQ

**Q: Can I run tests in parallel on multiple machines?**  
A: Yes, with Playwright's built-in workers or integrate with CI/CD pipelines like GitHub Actions, GitLab CI, or Jenkins.

**Q: How do I add new test cases?**  
A: Create new test files in the `tests/` directory following the existing pattern or add tests to existing files using `test()` or `test.describe()`.

**Q: Can I customize the page selectors?**  
A: Yes, update the selectors in the respective page class files (`src/pages/`).

**Q: How do I handle different test environments?**  
A: Update the `baseURL` in `playwright.config.js` or pass it as an environment variable:
```javascript
baseURL: process.env.BASE_URL || 'https://www.saucedemo.com'
```

**Q: Can I run a single test?**  
A: Yes, use the `--grep` option:
```bash
npx playwright test --grep "should login with valid credentials"
```

---

**Happy Testing! 🚀**
