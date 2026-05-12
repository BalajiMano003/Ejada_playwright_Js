/**
 * Configuration Module
 * Centralized configuration management for the test automation framework
 * Loads values from environment variables with sensible defaults
 */

/**
 * Application Configuration Object
 * All environment variables should be defined here
 */
const config = {
  // Application URL
  baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
  
  // Test User Credentials
  users: {
    standard: {
      username: process.env.STANDARD_USER_USERNAME || 'standard_user',
      password: process.env.STANDARD_USER_PASSWORD || 'secret_sauce',
    },
    problem: {
      username: process.env.PROBLEM_USER_USERNAME || 'problem_user',
      password: process.env.PROBLEM_USER_PASSWORD || 'secret_sauce',
    },
    performanceGlitch: {
      username: process.env.PERFORMANCE_GLITCH_USER_USERNAME || 'performance_glitch_user',
      password: process.env.PERFORMANCE_GLITCH_USER_PASSWORD || 'secret_sauce',
    },
    lockedOut: {
      username: process.env.LOCKED_OUT_USER_USERNAME || 'locked_out_user',
      password: process.env.LOCKED_OUT_USER_PASSWORD || 'secret_sauce',
    },
  },

  // Test Data - Checkout Information
  testData: {
    checkout: {
      firstName: process.env.CHECKOUT_FIRST_NAME || 'John',
      lastName: process.env.CHECKOUT_LAST_NAME || 'Doe',
      postalCode: process.env.CHECKOUT_POSTAL_CODE || '12345',
    },
  },

  // API Endpoints (relative paths)
  endpoints: {
    inventory: process.env.INVENTORY_ENDPOINT || '/inventory.html',
    cart: process.env.CART_ENDPOINT || '/cart.html',
    checkoutStepOne: process.env.CHECKOUT_STEP_ONE_ENDPOINT || '/checkout-step-one.html',
    checkoutStepTwo: process.env.CHECKOUT_STEP_TWO_ENDPOINT || '/checkout-step-two.html',
    checkoutComplete: process.env.CHECKOUT_COMPLETE_ENDPOINT || '/checkout-complete.html',
  },

  // Playwright Configuration
  playwright: {
    // Timeout values (in milliseconds)
    timeout: parseInt(process.env.PLAYWRIGHT_TIMEOUT) || 30000,
    navigationTimeout: parseInt(process.env.PLAYWRIGHT_NAVIGATION_TIMEOUT) || 30000,
    
    // Headless mode
    headless: process.env.HEADLESS !== 'false',
    
    // Slow motion (in milliseconds) - useful for debugging
    slowMo: parseInt(process.env.SLOW_MO) || 0,
    
    // Browser launch arguments
    args: process.env.BROWSER_ARGS ? process.env.BROWSER_ARGS.split(',') : [],
  },

  // Test Execution Configuration
  execution: {
    // Parallel workers (0 = auto detect)
    workers: parseInt(process.env.WORKERS) || 0,
    
    // Retries on failure
    retries: parseInt(process.env.RETRIES) || 0,
    
    // Environment (dev, staging, prod)
    environment: process.env.ENVIRONMENT || 'prod',
  },

  // Logging Configuration
  logging: {
    // Log level: 'debug', 'info', 'warn', 'error'
    level: process.env.LOG_LEVEL || 'info',
    
    // Enable detailed logging
    verbose: process.env.VERBOSE === 'true',
  },
};

/**
 * Export configuration object
 */
export default config;
