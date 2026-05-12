import { BasePage } from './BasePage.js';

/**
 * CartPage class - Page Object Model for Sauce Demo shopping cart page
 * Handles all cart-related interactions and verifications
 */
export class CartPage extends BasePage {
  // Selectors
  pageTitle = '[data-test="title"]';
  cartItem = '[data-test="cart-list-item"]';
  cartItemName = '[data-test="inventory-item-name"]';
  cartItemPrice = '[data-test="inventory-item-price"]';
  cartItemQuantity = '[data-test="item-quantity"]';
  removeButton = 'button[id*="remove"]';
  continueShoppingButton = '[data-test="continue-shopping"]';
  checkoutButton = '[data-test="checkout"]';
  cartContents = '[data-test="cart-list"]';

  /**
   * Check if cart page is loaded
   * @returns {Promise<boolean>} Is page loaded
   */
  async isCartPageLoaded() {
    return await this.isElementVisible(this.pageTitle);
  }

  /**
   * Get page title text
   * @returns {Promise<string>} Page title
   */
  async getPageTitleText() {
    return await this.getText(this.pageTitle);
  }

  /**
   * Get cart item count
   * @returns {Promise<number>} Number of items in cart
   */
  async getCartItemCount() {
    // Wait for cart items to be visible (with a short timeout)
    try {
      await this.waitForElement(this.cartItem, 5000);
    } catch (e) {
      // If no items found, that's okay - return 0
    }
    return await this.getElementCount(this.cartItem);
  }

  /**
   * Get all cart item names
   * @returns {Promise<Array>} Array of item names
   */
  async getAllCartItemNames() {
    return await this.page.locator(this.cartItemName).allTextContents();
  }

  /**
   * Get all cart item prices
   * @returns {Promise<Array>} Array of item prices
   */
  async getAllCartItemPrices() {
    return await this.page.locator(this.cartItemPrice).allTextContents();
  }

  /**
   * Remove item from cart by index
   * @param {number} index - Item index (0-based)
   */
  async removeItemByIndex(index) {
    const buttons = await this.page.locator(this.removeButton);
    await buttons.nth(index).click();
  }

  /**
   * Remove item from cart by name
   * @param {string} itemName - Item name
   */
  async removeItemByName(itemName) {
    const item = this.page.locator(this.cartItem).filter({
      has: this.page.locator(this.cartItemName, { hasText: itemName })
    });
    const removeBtn = item.locator(this.removeButton);
    await removeBtn.click();
  }

  /**
   * Click continue shopping button
   */
  async clickContinueShopping() {
    await this.click(this.continueShoppingButton);
  }

  /**
   * Click checkout button
   */
  async clickCheckout() {
    await this.click(this.checkoutButton);
  }

  /**
   * Verify item exists in cart
   * @param {string} itemName - Item name
   * @returns {Promise<boolean>} Item exists in cart
   */
  async isItemInCart(itemName) {
    const items = await this.getAllCartItemNames();
    return items.some(item => item.includes(itemName));
  }

  /**
   * Get cart item quantity
   * @param {number} index - Item index (0-based)
   * @returns {Promise<string>} Item quantity
   */
  async getCartItemQuantity(index) {
    const quantities = await this.page.locator(this.cartItemQuantity).allTextContents();
    return quantities[index];
  }

  /**
   * Get cart item info by index
   * @param {number} index - Item index (0-based)
   * @returns {Promise<Object>} Item info
   */
  async getCartItemInfoByIndex(index) {
    const item = this.page.locator(this.cartItem).nth(index);
    const name = await item.locator(this.cartItemName).textContent();
    const price = await item.locator(this.cartItemPrice).textContent();
    const quantity = await item.locator(this.cartItemQuantity).textContent();
    return { name, price, quantity };
  }

  /**
   * Check if cart is empty
   * @returns {Promise<boolean>} Is cart empty
   */
  async isCartEmpty() {
    return (await this.getCartItemCount()) === 0;
  }

  /**
   * Check if checkout button is visible
   * @returns {Promise<boolean>} Is checkout button visible
   */
  async isCheckoutButtonVisible() {
    return await this.isElementVisible(this.checkoutButton);
  }
}
