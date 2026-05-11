import { BasePage } from './BasePage.js';

/**
 * LoginPage class - Page Object Model for Sauce Demo login page
 * Handles all login-related interactions and verifications
 */
export class LoginPage extends BasePage {
  // Selectors
  usernameInput = '[data-test="username"]';
  passwordInput = '[data-test="password"]';
  loginButton = '[data-test="login-button"]';
  errorMessage = '[data-test="error"]';
  appLogo = '.login_logo';

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.goto('');
  }

  /**
   * Enter username
   * @param {string} username - Username to enter
   */
  async enterUsername(username) {
    await this.fillInput(this.usernameInput, username);
  }

  /**
   * Enter password
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    await this.fillInput(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.click(this.loginButton);
  }

  /**
   * Perform login with username and password
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    await this.navigateToLogin();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message
   */
  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>} Is error visible
   */
  async isErrorDisplayed() {
    return await this.isElementVisible(this.errorMessage);
  }

  /**
   * Check if login page is displayed
   * @returns {Promise<boolean>} Is login page visible
   */
  async isLoginPageDisplayed() {
    return await this.isElementVisible(this.appLogo);
  }

  /**
   * Verify error message contains specific text
   * @param {string} expectedText - Expected error text
   * @returns {Promise<boolean>} Does error contain text
   */
  async verifyErrorMessage(expectedText) {
    return await this.elementContainsText(this.errorMessage, expectedText);
  }

  /**
   * Get username input value
   * @returns {Promise<string>} Username value
   */
  async getUsernameValue() {
    return await this.page.inputValue(this.usernameInput);
  }

  /**
   * Get password input value
   * @returns {Promise<string>} Password value
   */
  async getPasswordValue() {
    return await this.page.inputValue(this.passwordInput);
  }

  /**
   * Clear username input
   */
  async clearUsername() {
    await this.clearInput(this.usernameInput);
  }

  /**
   * Clear password input
   */
  async clearPassword() {
    await this.clearInput(this.passwordInput);
  }
}
