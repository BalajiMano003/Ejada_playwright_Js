# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order.spec.js >> Sauce Demo Order Scenario Tests >> Complete Order Flow >> should complete order with single product
- Location: tests\order.spec.js:26:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 0
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
        - generic [ref=e14]: "1"
      - generic [ref=e16]: Your Cart
    - generic [ref=e18]:
      - generic [ref=e19]:
        - generic [ref=e20]: QTY
        - generic [ref=e21]: Description
        - generic [ref=e22]:
          - generic [ref=e23]: "1"
          - generic [ref=e24]:
            - link "Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e26]: Sauce Labs Backpack
            - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e28]:
              - generic [ref=e29]: $29.99
              - button "Remove" [ref=e30] [cursor=pointer]
      - generic [ref=e31]:
        - button "Go back Continue Shopping" [ref=e32] [cursor=pointer]:
          - img "Go back" [ref=e33]
          - text: Continue Shopping
        - button "Checkout" [ref=e34] [cursor=pointer]
  - contentinfo [ref=e35]:
    - list [ref=e36]:
      - listitem [ref=e37]:
        - link "Twitter" [ref=e38] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e39]:
        - link "Facebook" [ref=e40] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e41]:
        - link "LinkedIn" [ref=e42] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e43]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import { LoginPage } from '../src/pages/LoginPage.js';
  3   | import { InventoryPage } from '../src/pages/InventoryPage.js';
  4   | import { CartPage } from '../src/pages/CartPage.js';
  5   | import { CheckoutPage } from '../src/pages/CheckoutPage.js';
  6   | 
  7   | test.describe('Sauce Demo Order Scenario Tests', () => {
  8   |   let loginPage;
  9   |   let inventoryPage;
  10  |   let cartPage;
  11  |   let checkoutPage;
  12  | 
  13  |   test.beforeEach(async ({ page }) => {
  14  |     loginPage = new LoginPage(page);
  15  |     inventoryPage = new InventoryPage(page);
  16  |     cartPage = new CartPage(page);
  17  |     checkoutPage = new CheckoutPage(page);
  18  | 
  19  |     // Login before each test
  20  |     await loginPage.navigateToLogin();
  21  |     await loginPage.login('standard_user', 'secret_sauce');
  22  |     await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  23  |   });
  24  | 
  25  |   test.describe('Complete Order Flow', () => {
  26  |     test('should complete order with single product', async ({ page }) => {
  27  |       // Verify we're on inventory page
  28  |       expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);
  29  | 
  30  |       // Get initial product info
  31  |       const productInfo = await inventoryPage.getProductInfoByIndex(0);
  32  |       console.log('Adding product to cart:', productInfo.name);
  33  | 
  34  |       // Add first product to cart
  35  |       await inventoryPage.addProductToCartByIndex(0);
  36  | 
  37  |       // Verify cart badge shows 1 item
  38  |       expect(await inventoryPage.getCartItemCount()).toBe(1);
  39  | 
  40  |       // Click cart icon to go to cart page
  41  |       await inventoryPage.clickCartIcon();
  42  |       await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  43  | 
  44  |       // Verify cart page loaded
  45  |       expect(await cartPage.isCartPageLoaded()).toBe(true);
> 46  |       expect(await cartPage.getCartItemCount()).toBe(1);
      |                                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  47  | 
  48  |       // Verify product is in cart
  49  |       const cartItems = await cartPage.getAllCartItemNames();
  50  |       expect(cartItems[0]).toContain(productInfo.name);
  51  | 
  52  |       // Click checkout
  53  |       await cartPage.clickCheckout();
  54  |       await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  55  | 
  56  |       // Verify checkout step one loaded
  57  |       expect(await checkoutPage.isCheckoutStepOneLoaded()).toBe(true);
  58  | 
  59  |       // Fill checkout information
  60  |       await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
  61  | 
  62  |       // Click continue
  63  |       await checkoutPage.clickContinue();
  64  |       await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
  65  | 
  66  |       // Verify checkout step two loaded
  67  |       expect(await checkoutPage.isCheckoutStepTwoLoaded()).toBe(true);
  68  | 
  69  |       // Verify product is on checkout overview
  70  |       expect(await checkoutPage.getCheckoutCartItemCount()).toBe(1);
  71  |       const checkoutItems = await checkoutPage.getCheckoutCartItems();
  72  |       expect(checkoutItems[0]).toContain(productInfo.name);
  73  | 
  74  |       // Click finish
  75  |       await checkoutPage.clickFinish();
  76  |       await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
  77  | 
  78  |       // Verify order completion
  79  |       expect(await checkoutPage.isCheckoutCompleteLoaded()).toBe(true);
  80  |       const completionHeader = await checkoutPage.getCompletionHeaderText();
  81  |       expect(completionHeader).toContain('Thank you for your order');
  82  |     });
  83  | 
  84  |     test('should handle checkout information validation', async ({ page }) => {
  85  |       // Add product to cart
  86  |       await inventoryPage.addProductToCartByIndex(0);
  87  |       await inventoryPage.clickCartIcon();
  88  |       await cartPage.clickCheckout();
  89  | 
  90  |       // Try to continue without filling information
  91  |       await checkoutPage.clickContinue();
  92  | 
  93  |       // Verify error message
  94  |       expect(await checkoutPage.isErrorDisplayed()).toBe(true);
  95  |       const errorMsg = await checkoutPage.getErrorMessage();
  96  |       expect(errorMsg).toContain('First Name is required');
  97  |     });
  98  | 
  99  |     test('should handle missing first name', async ({ page }) => {
  100 |       // Add product to cart
  101 |       await inventoryPage.addProductToCartByIndex(0);
  102 |       await inventoryPage.clickCartIcon();
  103 |       await cartPage.clickCheckout();
  104 | 
  105 |       // Fill only last name and postal code
  106 |       await checkoutPage.enterLastName('Doe');
  107 |       await checkoutPage.enterPostalCode('12345');
  108 |       await checkoutPage.clickContinue();
  109 | 
  110 |       // Verify error message
  111 |       expect(await checkoutPage.isErrorDisplayed()).toBe(true);
  112 |       const errorMsg = await checkoutPage.getErrorMessage();
  113 |       expect(errorMsg).toContain('First Name is required');
  114 |     });
  115 | 
  116 |     test('should handle missing last name', async ({ page }) => {
  117 |       // Add product to cart
  118 |       await inventoryPage.addProductToCartByIndex(0);
  119 |       await inventoryPage.clickCartIcon();
  120 |       await cartPage.clickCheckout();
  121 | 
  122 |       // Fill only first name and postal code
  123 |       await checkoutPage.enterFirstName('John');
  124 |       await checkoutPage.enterPostalCode('12345');
  125 |       await checkoutPage.clickContinue();
  126 | 
  127 |       // Verify error message
  128 |       expect(await checkoutPage.isErrorDisplayed()).toBe(true);
  129 |       const errorMsg = await checkoutPage.getErrorMessage();
  130 |       expect(errorMsg).toContain('Last Name is required');
  131 |     });
  132 | 
  133 |     test('should handle missing postal code', async ({ page }) => {
  134 |       // Add product to cart
  135 |       await inventoryPage.addProductToCartByIndex(0);
  136 |       await inventoryPage.clickCartIcon();
  137 |       await cartPage.clickCheckout();
  138 | 
  139 |       // Fill only first name and last name
  140 |       await checkoutPage.enterFirstName('John');
  141 |       await checkoutPage.enterLastName('Doe');
  142 |       await checkoutPage.clickContinue();
  143 | 
  144 |       // Verify error message
  145 |       expect(await checkoutPage.isErrorDisplayed()).toBe(true);
  146 |       const errorMsg = await checkoutPage.getErrorMessage();
```