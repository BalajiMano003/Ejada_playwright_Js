import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage.js';
import { InventoryPage } from '../src/pages/InventoryPage.js';

test.describe('Sauce Demo Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
  });

  test.describe('Valid Credentials Tests', () => {
    test('should login with valid credentials - standard_user', async ({ page }) => {
      loginPage = new LoginPage(page);
      const inventoryPage = new InventoryPage(page);

      // Perform login
      await loginPage.login('standard_user', 'secret_sauce');

      // Verify successful login
      await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
      expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);
      expect(await inventoryPage.getPageTitleText()).toBe('Products');
    });

    test('should login with valid credentials - problem_user', async ({ page }) => {
      loginPage = new LoginPage(page);
      const inventoryPage = new InventoryPage(page);

      // Perform login
      await loginPage.login('problem_user', 'secret_sauce');

      // Verify successful login
      await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
      expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);
    });

    test('should login with valid credentials - performance_glitch_user', async ({ page }) => {
      loginPage = new LoginPage(page);
      const inventoryPage = new InventoryPage(page);

      // Perform login
      await loginPage.login('performance_glitch_user', 'secret_sauce');

      // Verify successful login
      await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
      expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);
    });
  });

  test.describe('Invalid Credentials Tests', () => {
    test('should show error with invalid username', async ({ page }) => {
      // Enter invalid credentials
      await loginPage.enterUsername('invalid_user');
      await loginPage.enterPassword('secret_sauce');
      await loginPage.clickLoginButton();

      // Verify error message
      expect(await loginPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain('Username and password do not match');
    });

    test('should show error with invalid password', async ({ page }) => {
      // Enter invalid credentials
      await loginPage.enterUsername('standard_user');
      await loginPage.enterPassword('wrong_password');
      await loginPage.clickLoginButton();

      // Verify error message
      expect(await loginPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain('Username and password do not match');
    });

    test('should show error with both invalid username and password', async ({ page }) => {
      // Enter invalid credentials
      await loginPage.enterUsername('invalid_user');
      await loginPage.enterPassword('invalid_password');
      await loginPage.clickLoginButton();

      // Verify error message
      expect(await loginPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain('Username and password do not match');
    });
  });

  test.describe('Empty Fields Tests', () => {
    test('should show error when username is empty', async ({ page }) => {
      // Leave username empty
      await loginPage.enterPassword('secret_sauce');
      await loginPage.clickLoginButton();

      // Verify error message
      expect(await loginPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain('Username is required');
    });

    test('should show error when password is empty', async ({ page }) => {
      // Leave password empty
      await loginPage.enterUsername('standard_user');
      await loginPage.clickLoginButton();

      // Verify error message
      expect(await loginPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain('Password is required');
    });

    test('should show error when both username and password are empty', async ({ page }) => {
      // Leave both empty
      await loginPage.clickLoginButton();

      // Verify error message
      expect(await loginPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain('Username is required');
    });
  });

  test.describe('Locked Out User Tests', () => {
    test('should show error for locked_out_user', async ({ page }) => {
      // Try to login with locked out user
      await loginPage.login('locked_out_user', 'secret_sauce');

      // Verify error message
      expect(await loginPage.isErrorDisplayed()).toBe(true);
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain('Sorry, this user has been locked out');
    });
  });

  test.describe('Login UI Tests', () => {
    test('should display login page elements', async ({ page }) => {
      // Verify all login elements are visible
      expect(await loginPage.isLoginPageDisplayed()).toBe(true);
      expect(await loginPage.isElementVisible(loginPage.usernameInput)).toBe(true);
      expect(await loginPage.isElementVisible(loginPage.passwordInput)).toBe(true);
      expect(await loginPage.isElementVisible(loginPage.loginButton)).toBe(true);
    });

    test('should clear username field', async ({ page }) => {
      // Enter username
      await loginPage.enterUsername('test_user');
      expect(await loginPage.getUsernameValue()).toBe('test_user');

      // Clear username
      await loginPage.clearUsername();
      expect(await loginPage.getUsernameValue()).toBe('');
    });

    test('should clear password field', async ({ page }) => {
      // Enter password
      await loginPage.enterPassword('test_password');
      expect(await loginPage.getPasswordValue()).toBe('test_password');

      // Clear password
      await loginPage.clearPassword();
      expect(await loginPage.getPasswordValue()).toBe('');
    });
  });
});    