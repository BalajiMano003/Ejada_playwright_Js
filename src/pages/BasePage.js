/**
 * BasePage class - Base class for all page objects
 * Provides common functionality and utilities for all page classes
 */
export class BasePage {
  /**
   * Constructor
   * @param {Page} page - Playwright Page object
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a URL
   * @param {string} url - URL path to navigate to
   */
  async goto(url) {
    await this.page.goto(url);
  }

  /**
   * Fill input field with text
   * @param {string} selector - Element selector
   * @param {string} text - Text to fill
   */
  async fillInput(selector, text) {
    await this.page.fill(selector, text);
  }

  /**
   * Click an element
   * @param {string} selector - Element selector
   */
  async click(selector) {
    await this.page.click(selector);
  }

  /**
   * Get text from an element
   * @param {string} selector - Element selector
   * @returns {Promise<string>} Text content
   */
  async getText(selector) {
    return await this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>} Is element visible
   */
  async isElementVisible(selector) {
    return await this.page.isVisible(selector);
  }

  /**
   * Wait for element to be visible
   * @param {string} selector - Element selector
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForElement(selector, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation() {
    await this.page.waitForNavigation({ waitUntil: 'domcontentloaded' });
  }

  /**
   * Reload page
   */
  async reload() {
    await this.page.reload();
  }

  /**
   * Get element count
   * @param {string} selector - Element selector
   * @returns {Promise<number>} Number of elements
   */
  async getElementCount(selector) {
    return await this.page.locator(selector).count();
  }

  /**
   * Verify element contains text
   * @param {string} selector - Element selector
   * @param {string} text - Text to verify
   * @returns {Promise<boolean>} Does element contain text
   */
  async elementContainsText(selector, text) {
    const element = this.page.locator(selector);
    return await element.textContent().then(content => content.includes(text));
  }

  /**
   * Take screenshot
   * @param {string} fileName - Screenshot file name
   */
  async takeScreenshot(fileName) {
    await this.page.screenshot({ path: `screenshots/${fileName}.png` });
  }

  /**
   * Clear input field
   * @param {string} selector - Element selector
   */
  async clearInput(selector) {
    await this.page.locator(selector).clear();
  }

  /**
   * Press key
   * @param {string} selector - Element selector
   * @param {string} key - Key to press
   */
  async pressKey(selector, key) {
    await this.page.locator(selector).press(key);
  }
}
