import { BasePage } from './BasePage.js';

/**
 * CheckoutPage class - Page Object Model for Sauce Demo checkout pages
 * Handles all checkout-related interactions and verifications
 */
export class CheckoutPage extends BasePage {
  // Selectors - Common
  pageTitle = '[data-test="title"]';

  // Checkout Step One
  firstNameInput = '[data-test="firstName"]';
  lastNameInput = '[data-test="lastName"]';
  postalCodeInput = '[data-test="postalCode"]';
  continueButton = '[data-test="continue"]';
  errorMessage = '[data-test="error"]';

  // Checkout Step Two
  finishButton = '[data-test="finish"]';
  cartList = '[data-test="cart-list"]';
  itemTotal = '[data-test="subtotal-label"]';
  tax = '[data-test="tax-label"]';
  totalPrice = '[data-test="total-label"]';
  summaryInfo = '[data-test="summary-info"]';

  // Checkout Complete
  completeContainer = '[data-test="checkout-complete-container"]';
  completeHeader = '[data-test="complete-header"]';
  completeText = '[data-test="complete-text"]';

  /**
   * Check if checkout step one page is loaded
   * @returns {Promise<boolean>} Is page loaded
   */
  async isCheckoutStepOneLoaded() {
    return await this.isElementVisible(this.firstNameInput);
  }

  /**
   * Check if checkout step two page is loaded
   * @returns {Promise<boolean>} Is page loaded
   */
  async isCheckoutStepTwoLoaded() {
    return await this.isElementVisible(this.finishButton);
  }

  /**
   * Check if checkout complete page is loaded
   * @returns {Promise<boolean>} Is page loaded
   */
  async isCheckoutCompleteLoaded() {
    return await this.isElementVisible(this.completeContainer);
  }

  /**
   * Enter first name
   * @param {string} firstName - First name
   */
  async enterFirstName(firstName) {
    await this.fillInput(this.firstNameInput, firstName);
  }

  /**
   * Enter last name
   * @param {string} lastName - Last name
   */
  async enterLastName(lastName) {
    await this.fillInput(this.lastNameInput, lastName);
  }

  /**
   * Enter postal code
   * @param {string} postalCode - Postal code
   */
  async enterPostalCode(postalCode) {
    await this.fillInput(this.postalCodeInput, postalCode);
  }

  /**
   * Fill checkout information
   * @param {string} firstName - First name
   * @param {string} lastName - Last name
   * @param {string} postalCode - Postal code
   */
  async fillCheckoutInfo(firstName, lastName, postalCode) {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinue() {
    await this.click(this.continueButton);
  }

  /**
   * Click finish button
   */
  async clickFinish() {
    await this.click(this.finishButton);
  }

  /**
   * Get error message
   * @returns {Promise<string>} Error message
   */
  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>} Is error displayed
   */
  async isErrorDisplayed() {
    return await this.isElementVisible(this.errorMessage);
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getPageTitle() {
    return await this.getText(this.pageTitle);
  }

  /**
   * Get completion header text
   * @returns {Promise<string>} Header text
   */
  async getCompletionHeaderText() {
    return await this.getText(this.completeHeader);
  }

  /**
   * Get completion message text
   * @returns {Promise<string>} Completion message
   */
  async getCompletionMessageText() {
    return await this.getText(this.completeText);
  }

  /**
   * Get item total
   * @returns {Promise<string>} Item total
   */
  async getItemTotal() {
    return await this.getText(this.itemTotal);
  }

  /**
   * Get tax amount
   * @returns {Promise<string>} Tax amount
   */
  async getTaxAmount() {
    return await this.getText(this.tax);
  }

  /**
   * Get total price
   * @returns {Promise<string>} Total price
   */
  async getTotalPrice() {
    return await this.getText(this.totalPrice);
  }

  /**
   * Get cart items on checkout
   * @returns {Promise<Array>} Array of cart items
   */
  async getCheckoutCartItems() {
    const items = await this.page.locator('[data-test="inventory-item-name"]').allTextContents();
    return items;
  }

  /**
   * Get cart item count on checkout
   * @returns {Promise<number>} Number of items
   */
  async getCheckoutCartItemCount() {
    return await this.getElementCount('[data-test="cart-list-item"]');
  }

  /**
   * Clear first name input
   */
  async clearFirstName() {
    await this.clearInput(this.firstNameInput);
  }

  /**
   * Clear last name input
   */
  async clearLastName() {
    await this.clearInput(this.lastNameInput);
  }

  /**
   * Clear postal code input
   */
  async clearPostalCode() {
    await this.clearInput(this.postalCodeInput);
  }
}
