import { BasePage } from './BasePage.js';

/**
 * InventoryPage class - Page Object Model for Sauce Demo inventory/products page
 * Handles all product listing and cart operations
 */
export class InventoryPage extends BasePage {
  // Selectors
  pageTitle = '[data-test="title"]';
  productList = '[data-test="inventory-list"]';
  productItem = '[data-test="inventory-item"]';
  productName = '[data-test="inventory-item-name"]';
  productPrice = '[data-test="inventory-item-price"]';
  addToCartButton = 'button[id*="add-to-cart"]';
  removeFromCartButton = 'button[id*="remove"]';
  cartIcon = '.shopping_cart_link';
  cartBadge = '.shopping_cart_badge';
  sortDropdown = '[data-test="product-sort-container"]';
  burgerMenu = '#react-burger-menu-btn';
  logoutLink = '#logout_sidebar_link';

  /**
   * Check if inventory page is loaded
   * @returns {Promise<boolean>} Is page loaded
   */
  async isInventoryPageLoaded() {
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
   * Get all product names
   * @returns {Promise<Array>} Array of product names
   */
  async getAllProductNames() {
    const products = await this.page.locator(this.productName).allTextContents();
    return products;
  }

  /**
   * Get product count
   * @returns {Promise<number>} Number of products
   */
  async getProductCount() {
    return await this.getElementCount(this.productItem);
  }

  /**
   * Add product to cart by index
   * @param {number} index - Product index (0-based)
   */
  async addProductToCartByIndex(index) {
    const buttons = await this.page.locator(this.addToCartButton);
    await buttons.nth(index).click();
    // Wait a moment for cart badge to update
    await this.page.waitForTimeout(500);
  }

  /**
   * Add product to cart by name
   * @param {string} productName - Product name
   */
  async addProductToCartByName(productName) {
    const productElement = this.page.locator(this.productItem).filter({ 
      has: this.page.locator(this.productName, { hasText: productName }) 
    });
    const addButton = productElement.locator(this.addToCartButton);
    await addButton.click();
    // Wait a moment for cart badge to update
    await this.page.waitForTimeout(500);
  }

  /**
   * Remove product from cart by index
   * @param {number} index - Product index (0-based)
   */
  async removeProductFromCartByIndex(index) {
    const buttons = await this.page.locator(this.removeFromCartButton);
    await buttons.nth(index).click();
  }

  /**
   * Get cart item count
   * @returns {Promise<number>} Number of items in cart
   */
  async getCartItemCount() {
    const badge = this.page.locator(this.cartBadge);
    if (await badge.isVisible()) {
      return parseInt(await this.getText(this.cartBadge));
    }
    return 0;
  }

  /**
   * Click cart icon
   */
  async clickCartIcon() {
    // Wait for page to be ready
    await this.page.waitForLoadState('domcontentloaded');
    await this.click(this.cartIcon);
  }

  /**
   * Sort products
   * @param {string} sortOption - Sort option value
   */
  async sortProducts(sortOption) {
    await this.click(this.sortDropdown);
    await this.page.selectOption(this.sortDropdown, sortOption);
  }

  /**
   * Get product price by index
   * @param {number} index - Product index (0-based)
   * @returns {Promise<string>} Product price
   */
  async getProductPriceByIndex(index) {
    const prices = await this.page.locator(this.productPrice).allTextContents();
    return prices[index];
  }

  /**
   * Click burger menu
   */
  async clickBurgerMenu() {
    await this.click(this.burgerMenu);
  }

  /**
   * Logout
   */
  async logout() {
    await this.clickBurgerMenu();
    await this.click(this.logoutLink);
  }

  /**
   * Check if add to cart button is visible for product
   * @param {number} index - Product index (0-based)
   * @returns {Promise<boolean>} Is button visible
   */
  async isAddToCartButtonVisible(index) {
    const buttons = await this.page.locator(this.addToCartButton);
    return await buttons.nth(index).isVisible();
  }

  /**
   * Get product info by index
   * @param {number} index - Product index (0-based)
   * @returns {Promise<Object>} Product info
   */
  async getProductInfoByIndex(index) {
    const item = this.page.locator(this.productItem).nth(index);
    const name = await item.locator(this.productName).textContent();
    const price = await item.locator(this.productPrice).textContent();
    return { name, price };
  }
}
