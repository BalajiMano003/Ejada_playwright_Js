# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: order.spec.js >> Sauce Demo Order Scenario Tests >> Product Listing >> should sort products
- Location: tests\order.spec.js:238:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Backpack"
Received: "Sauce Labs Backpack"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic:
          - generic:
            - generic [ref=e7]:
              - button "Open Menu" [ref=e8] [cursor=pointer]
              - img "Open Menu" [ref=e9]
            - generic [ref=e10]:
              - navigation [ref=e12]:
                - link [ref=e13] [cursor=pointer]:
                  - /url: "#"
                  - text: All Items
                - link [ref=e14] [cursor=pointer]:
                  - /url: https://saucelabs.com/
                  - text: About
                - link [ref=e15] [cursor=pointer]:
                  - /url: "#"
                  - text: Logout
                - link [ref=e16] [cursor=pointer]:
                  - /url: "#"
                  - text: Reset App State
              - generic [ref=e17]:
                - button [ref=e18] [cursor=pointer]: Close Menu
                - img [ref=e19]
        - generic [ref=e21]: Swag Labs
      - generic [ref=e24]:
        - generic [ref=e25]: Products
        - generic [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: Name (A to Z)
          - combobox [ref=e29]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - generic [ref=e33]:
      - generic [ref=e34]:
        - link "Sauce Labs Backpack" [ref=e36] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Backpack" [ref=e37]
        - generic [ref=e38]:
          - generic [ref=e39]:
            - link "Sauce Labs Backpack" [ref=e40] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e41]: Sauce Labs Backpack
            - generic [ref=e42]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
          - generic [ref=e43]:
            - generic [ref=e44]: $29.99
            - button "Add to cart" [ref=e45] [cursor=pointer]
      - generic [ref=e46]:
        - link "Sauce Labs Bike Light" [ref=e48] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bike Light" [ref=e49]
        - generic [ref=e50]:
          - generic [ref=e51]:
            - link "Sauce Labs Bike Light" [ref=e52] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e53]: Sauce Labs Bike Light
            - generic [ref=e54]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
          - generic [ref=e55]:
            - generic [ref=e56]: $9.99
            - button "Add to cart" [ref=e57] [cursor=pointer]
      - generic [ref=e58]:
        - link "Sauce Labs Bolt T-Shirt" [ref=e60] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bolt T-Shirt" [ref=e61]
        - generic [ref=e62]:
          - generic [ref=e63]:
            - link "Sauce Labs Bolt T-Shirt" [ref=e64] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e65]: Sauce Labs Bolt T-Shirt
            - generic [ref=e66]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
          - generic [ref=e67]:
            - generic [ref=e68]: $15.99
            - button "Add to cart" [ref=e69] [cursor=pointer]
      - generic [ref=e70]:
        - link "Sauce Labs Fleece Jacket" [ref=e72] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Fleece Jacket" [ref=e73]
        - generic [ref=e74]:
          - generic [ref=e75]:
            - link "Sauce Labs Fleece Jacket" [ref=e76] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e77]: Sauce Labs Fleece Jacket
            - generic [ref=e78]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
          - generic [ref=e79]:
            - generic [ref=e80]: $49.99
            - button "Add to cart" [ref=e81] [cursor=pointer]
      - generic [ref=e82]:
        - link "Sauce Labs Onesie" [ref=e84] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Onesie" [ref=e85]
        - generic [ref=e86]:
          - generic [ref=e87]:
            - link "Sauce Labs Onesie" [ref=e88] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e89]: Sauce Labs Onesie
            - generic [ref=e90]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
          - generic [ref=e91]:
            - generic [ref=e92]: $7.99
            - button "Add to cart" [ref=e93] [cursor=pointer]
      - generic [ref=e94]:
        - link "Test.allTheThings() T-Shirt (Red)" [ref=e96] [cursor=pointer]:
          - /url: "#"
          - img "Test.allTheThings() T-Shirt (Red)" [ref=e97]
        - generic [ref=e98]:
          - generic [ref=e99]:
            - link "Test.allTheThings() T-Shirt (Red)" [ref=e100] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e101]: Test.allTheThings() T-Shirt (Red)
            - generic [ref=e102]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
          - generic [ref=e103]:
            - generic [ref=e104]: $15.99
            - button "Add to cart" [ref=e105] [cursor=pointer]
  - contentinfo [ref=e106]:
    - list [ref=e107]:
      - listitem [ref=e108]:
        - link "Twitter" [ref=e109] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e110]:
        - link "Facebook" [ref=e111] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e112]:
        - link "LinkedIn" [ref=e113] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e114]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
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
  187 |       expect(await cartPage.getCartItemCount()).toBe(1);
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
> 244 |       expect(productNames[0]).toBe('Backpack');
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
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