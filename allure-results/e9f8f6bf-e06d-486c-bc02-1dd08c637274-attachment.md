# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order.spec.js >> Sauce Demo Order Scenario Tests >> Cart Operations >> should remove product from cart page
- Location: tests\order.spec.js:180:5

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
  147 |       expect(errorMsg).toContain('Postal Code is required');
  148 |     });
  149 |   });
  150 | 
  151 |   test.describe('Cart Operations', () => {
  152 |     test('should add multiple products to cart', async ({ page }) => {
  153 |       // Get product count
  154 |       const totalProducts = await inventoryPage.getProductCount();
  155 |       expect(totalProducts).toBeGreaterThan(0);
  156 | 
  157 |       // Add first product
  158 |       await inventoryPage.addProductToCartByIndex(0);
  159 |       expect(await inventoryPage.getCartItemCount()).toBe(1);
  160 | 
  161 |       // Add second product
  162 |       await inventoryPage.addProductToCartByIndex(1);
  163 |       expect(await inventoryPage.getCartItemCount()).toBe(2);
  164 | 
  165 |       // Verify cart page
  166 |       await inventoryPage.clickCartIcon();
  167 |       expect(await cartPage.getCartItemCount()).toBe(2);
  168 |     });
  169 | 
  170 |     test('should remove product from cart on inventory page', async ({ page }) => {
  171 |       // Add product
  172 |       await inventoryPage.addProductToCartByIndex(0);
  173 |       expect(await inventoryPage.getCartItemCount()).toBe(1);
  174 | 
  175 |       // Remove product
  176 |       await inventoryPage.removeProductFromCartByIndex(0);
  177 |       expect(await inventoryPage.getCartItemCount()).toBe(0);
  178 |     });
  179 | 
  180 |     test('should remove product from cart page', async ({ page }) => {
  181 |       // Add product
  182 |       await inventoryPage.addProductToCartByIndex(0);
  183 |       const productInfo = await inventoryPage.getProductInfoByIndex(0);
  184 | 
  185 |       // Go to cart
  186 |       await inventoryPage.clickCartIcon();
> 187 |       expect(await cartPage.getCartItemCount()).toBe(1);
      |                                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  188 | 
  189 |       // Remove from cart page
  190 |       await cartPage.removeItemByIndex(0);
  191 |       expect(await cartPage.getCartItemCount()).toBe(0);
  192 |       expect(await cartPage.isCartEmpty()).toBe(true);
  193 |     });
  194 | 
  195 |     test('should verify continue shopping from cart', async ({ page }) => {
  196 |       // Add product
  197 |       await inventoryPage.addProductToCartByIndex(0);
  198 | 
  199 |       // Go to cart
  200 |       await inventoryPage.clickCartIcon();
  201 |       expect(await cartPage.isCartPageLoaded()).toBe(true);
  202 | 
  203 |       // Click continue shopping
  204 |       await cartPage.clickContinueShopping();
  205 |       await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  206 |       expect(await inventoryPage.isInventoryPageLoaded()).toBe(true);
  207 |     });
  208 |   });
  209 | 
  210 |   test.describe('Product Listing', () => {
  211 |     test('should display all products', async ({ page }) => {
  212 |       // Get product count
  213 |       const productCount = await inventoryPage.getProductCount();
  214 |       expect(productCount).toBeGreaterThan(0);
  215 | 
  216 |       // Get product names
  217 |       const productNames = await inventoryPage.getAllProductNames();
  218 |       expect(productNames.length).toBe(productCount);
  219 |       productNames.forEach(name => {
  220 |         expect(name.length).toBeGreaterThan(0);
  221 |       });
  222 |     });
  223 | 
  224 |     test('should add product to cart by name', async ({ page }) => {
  225 |       // Get first product name
  226 |       const productNames = await inventoryPage.getAllProductNames();
  227 |       const firstProductName = productNames[0];
  228 | 
  229 |       // Add by name
  230 |       await inventoryPage.addProductToCartByName(firstProductName);
  231 |       expect(await inventoryPage.getCartItemCount()).toBe(1);
  232 | 
  233 |       // Verify in cart
  234 |       await inventoryPage.clickCartIcon();
  235 |       expect(await cartPage.isItemInCart(firstProductName)).toBe(true);
  236 |     });
  237 | 
  238 |     test('should sort products', async ({ page }) => {
  239 |       // Sort by name A to Z
  240 |       await inventoryPage.sortProducts('az');
  241 | 
  242 |       // Get sorted names
  243 |       let productNames = await inventoryPage.getAllProductNames();
  244 |       expect(productNames[0]).toContain('Backpack');
  245 | 
  246 |       // Sort by price low to high
  247 |       await inventoryPage.sortProducts('lohi');
  248 |       const prices = await inventoryPage.page.locator('[data-test="inventory-item-price"]').allTextContents();
  249 |       
  250 |       // Verify ascending order
  251 |       for (let i = 1; i < prices.length; i++) {
  252 |         const prevPrice = parseFloat(prices[i - 1].replace('$', ''));
  253 |         const currPrice = parseFloat(prices[i].replace('$', ''));
  254 |         expect(currPrice).toBeGreaterThanOrEqual(prevPrice);
  255 |       }
  256 |     });
  257 |   });
  258 | 
  259 |   test.describe('Checkout Price Verification', () => {
  260 |     test('should verify product price in checkout', async ({ page }) => {
  261 |       // Add product and get its price
  262 |       const productInfo = await inventoryPage.getProductInfoByIndex(0);
  263 |       const inventoryPrice = productInfo.price;
  264 | 
  265 |       await inventoryPage.addProductToCartByIndex(0);
  266 |       await inventoryPage.clickCartIcon();
  267 | 
  268 |       // Get price from cart
  269 |       const cartPrices = await cartPage.getAllCartItemPrices();
  270 |       expect(cartPrices[0]).toBe(inventoryPrice);
  271 | 
  272 |       // Go to checkout
  273 |       await cartPage.clickCheckout();
  274 |       await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
  275 |       await checkoutPage.clickContinue();
  276 | 
  277 |       // Verify price in checkout overview
  278 |       const checkoutItems = await checkoutPage.page.locator('[data-test="inventory-item-price"]').allTextContents();
  279 |       expect(checkoutItems[0]).toBe(inventoryPrice);
  280 |     });
  281 |   });
  282 | });
```