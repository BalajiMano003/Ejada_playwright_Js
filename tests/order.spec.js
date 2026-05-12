import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage.js';
import { InventoryPage } from '../src/pages/InventoryPage.js';
import { CartPage } from '../src/pages/CartPage.js';
import { CheckoutPage } from '../src/pages/CheckoutPage.js';

test.describe('Sauce Demo Order Scenario Tests', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Login before each test
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test.describe('Complete Order Flow', () => {
    test('should complete order with single product', async ({ page }) => {
      // Verify we're on inventory page
      expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);

      // Get initial product info
      const productInfo = await inventoryPage.getProductInfoByIndex(0);
      console.log('Adding product to cart:', productInfo.name);

      // Add first product to cart
      await inventoryPage.addProductToCartByIndex(0);

      // Verify cart badge shows 1 item
      expect(await inventoryPage.getCartItemCount()).toBe(1);

      // Click cart icon to go to cart page
      await inventoryPage.clickCartIcon();
      await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

      // Verify cart page loaded
      expect(await cartPage.isCartPageLoaded()).toBe(true);
      expect(await cartPage.getCartItemCount()).toBe(1);

      // Verify product is in cart
      const cartItems = await cartPage.getAllCartItemNames();
      expect(cartItems[0]).toContain(productInfo.name);

      // Click checkout
      await cartPage.clickCheckout();
      await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

      // Verify checkout step one loaded
      expect(await checkoutPage.isCheckoutStepOneLoaded()).toBe(true);

      // Fill checkout information
      await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');

      // Click continue
      await checkoutPage.clickContinue();
      await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

      // Verify checkout step two loaded
      expect(await checkoutPage.isCheckoutStepTwoLoaded()).toBe(true);

      // Verify product is on checkout overview
      expect(await checkoutPage.getCheckoutCartItemCount()).toBe(1);
      const checkoutItems = await checkoutPage.getCheckoutCartItems();
      expect(checkoutItems[0]).toContain(productInfo.name);

      // Click finish
      await checkoutPage.clickFinish();
      await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');

      // Verify order completion
      expect(await checkoutPage.isCheckoutCompleteLoaded()).toBe(true);
      const completionHeader = await checkoutPage.getCompletionHeaderText();
      expect(completionHeader).toContain('Thank you for your order');
    });

    test('should handle checkout information validation', async ({ page }) => {
      // Add product to cart
      await inventoryPage.addProductToCartByIndex(0);
      await inventoryPage.clickCartIcon();
      await cartPage.clickCheckout();

      // Try to continue without filling information
      await checkoutPage.clickContinue();

      // Verify error message
      expect(await checkoutPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await checkoutPage.getErrorMessage();
      expect(errorMsg).toContain('First Name is required');
    });

    test('should handle missing first name', async ({ page }) => {
      // Add product to cart
      await inventoryPage.addProductToCartByIndex(0);
      await inventoryPage.clickCartIcon();
      await cartPage.clickCheckout();

      // Fill only last name and postal code
      await checkoutPage.enterLastName('Doe');
      await checkoutPage.enterPostalCode('12345');
      await checkoutPage.clickContinue();

      // Verify error message
      expect(await checkoutPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await checkoutPage.getErrorMessage();
      expect(errorMsg).toContain('First Name is required');
    });

    test('should handle missing last name', async ({ page }) => {
      // Add product to cart
      await inventoryPage.addProductToCartByIndex(0);
      await inventoryPage.clickCartIcon();
      await cartPage.clickCheckout();

      // Fill only first name and postal code
      await checkoutPage.enterFirstName('John');
      await checkoutPage.enterPostalCode('12345');
      await checkoutPage.clickContinue();

      // Verify error message
      expect(await checkoutPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await checkoutPage.getErrorMessage();
      expect(errorMsg).toContain('Last Name is required');
    });

    test('should handle missing postal code', async ({ page }) => {
      // Add product to cart
      await inventoryPage.addProductToCartByIndex(0);
      await inventoryPage.clickCartIcon();
      await cartPage.clickCheckout();

      // Fill only first name and last name
      await checkoutPage.enterFirstName('John');
      await checkoutPage.enterLastName('Doe');
      await checkoutPage.clickContinue();

      // Verify error message
      expect(await checkoutPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await checkoutPage.getErrorMessage();
      expect(errorMsg).toContain('Postal Code is required');
    });
  });

  test.describe('Cart Operations', () => {
    test('should add multiple products to cart', async ({ page }) => {
      // Get product count
      const totalProducts = await inventoryPage.getProductCount();
      expect(totalProducts).toBeGreaterThan(0);

      // Add first product
      await inventoryPage.addProductToCartByIndex(0);
      expect(await inventoryPage.getCartItemCount()).toBe(1);

      // Add second product
      await inventoryPage.addProductToCartByIndex(1);
      expect(await inventoryPage.getCartItemCount()).toBe(2);

      // Verify cart page
      await inventoryPage.clickCartIcon();
      expect(await cartPage.getCartItemCount()).toBe(2);
    });

    test('should remove product from cart on inventory page', async ({ page }) => {
      // Add product
      await inventoryPage.addProductToCartByIndex(0);
      expect(await inventoryPage.getCartItemCount()).toBe(1);

      // Remove product
      await inventoryPage.removeProductFromCartByIndex(0);
      expect(await inventoryPage.getCartItemCount()).toBe(0);
    });

    test('should remove product from cart page', async ({ page }) => {
      // Add product
      await inventoryPage.addProductToCartByIndex(0);
      const productInfo = await inventoryPage.getProductInfoByIndex(0);

      // Go to cart
      await inventoryPage.clickCartIcon();
      expect(await cartPage.getCartItemCount()).toBe(1);

      // Remove from cart page
      await cartPage.removeItemByIndex(0);
      expect(await cartPage.getCartItemCount()).toBe(0);
      expect(await cartPage.isCartEmpty()).toBe(true);
    });

    test('should verify continue shopping from cart', async ({ page }) => {
      // Add product
      await inventoryPage.addProductToCartByIndex(0);

      // Go to cart
      await inventoryPage.clickCartIcon();
      expect(await cartPage.isCartPageLoaded()).toBe(true);

      // Click continue shopping
      await cartPage.clickContinueShopping();
      await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
      expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);
    });
  });

  test.describe('Product Listing', () => {
    test('should display all products', async ({ page }) => {
      // Get product count
      const productCount = await inventoryPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);

      // Get product names
      const productNames = await inventoryPage.getAllProductNames();
      expect(productNames.length).toBe(productCount);
      productNames.forEach(name => {
        expect(name.length).toBeGreaterThan(0);
      });
    });

    test('should add product to cart by name', async ({ page }) => {
      // Get first product name
      const productNames = await inventoryPage.getAllProductNames();
      const firstProductName = productNames[0];

      // Add by name
      await inventoryPage.addProductToCartByName(firstProductName);
      expect(await inventoryPage.getCartItemCount()).toBe(1);

      // Verify in cart
      await inventoryPage.clickCartIcon();
      expect(await cartPage.isItemInCart(firstProductName)).toBe(true);
    });

    test('should sort products', async ({ page }) => {
      // Sort by name A to Z
      await inventoryPage.sortProducts('az');

      // Get sorted names
      let productNames = await inventoryPage.getAllProductNames();
      expect(productNames[0]).toContain('Backpack');

      // Sort by price low to high
      await inventoryPage.sortProducts('lohi');
      const prices = await inventoryPage.page.locator('[data-test="inventory-item-price"]').allTextContents();
      
      // Verify ascending order
      for (let i = 1; i < prices.length; i++) {
        const prevPrice = parseFloat(prices[i - 1].replace('$', ''));
        const currPrice = parseFloat(prices[i].replace('$', ''));
        expect(currPrice).toBeGreaterThanOrEqual(prevPrice);
      }
    });
  });

  test.describe('Checkout Price Verification', () => {
    test('should verify product price in checkout', async ({ page }) => {
      // Add product and get its price
      const productInfo = await inventoryPage.getProductInfoByIndex(0);
      const inventoryPrice = productInfo.price;

      await inventoryPage.addProductToCartByIndex(0);
      await inventoryPage.clickCartIcon();

      // Get price from cart
      const cartPrices = await cartPage.getAllCartItemPrices();
      expect(cartPrices[0]).toBe(inventoryPrice);

      // Go to checkout
      await cartPage.clickCheckout();
      await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
      await checkoutPage.clickContinue();

      // Verify price in checkout overview
      const checkoutItems = await checkoutPage.page.locator('[data-test="inventory-item-price"]').allTextContents();
      expect(checkoutItems[0]).toBe(inventoryPrice);
    });
  });
});