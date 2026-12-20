
class InventoryPage {

    constructor(page) {

        this.page = page;

        // Page Locators
        this.inventoryTitle = page.locator('.title');

        // Menu Locators
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.aboutButton = page.locator('#about_sidebar_link');
        this.logoutButton = page.locator('#logout_sidebar_link');
        this.resetAppStateButton = page.locator('#reset_sidebar_link');

        // Product Locators
        this.inventoryItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.addToCartButtons = page.locator('.inventory_item button');

        // Cart Locators
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');

        // Sorting Locator
        this.sortDropdown = page.locator('.product_sort_container');

    }

    // Verify Inventory Page
    async verifyInventoryPage() {

        await this.inventoryTitle.waitFor();

    }

    // Get Inventory Page Title
    async getPageTitle() {

        return await this.inventoryTitle.textContent();

    }

    // Get Total Products Count
    async getProductCount() {

        return await this.inventoryItems.count();

    }

    // Get All Product Names
    async getAllProductNames() {

        return await this.productNames.allTextContents();

    }

    // Get All Product Prices
    async getAllProductPrices() {

        return await this.productPrices.allTextContents();

    }

    // Add First Product To Cart
    async addFirstProductToCart() {

        await this.addToCartButtons.first().click();

    }

    // Add Product By Name
    async addProductToCart(productName) {

        const product = this.page.locator('.inventory_item')
            .filter({ hasText: productName });

        await product.locator('button').click();

    }

    // Open Cart
    async openCart() {

        await this.cartIcon.click();

    }

    // Get Cart Item Count
    async getCartItemCount() {

        return await this.cartBadge.count();

    }

    // Sort Products
    async sortProducts(option) {

        await this.sortDropdown.selectOption(option);

    }

    // Open Hamburger Menu
    async openMenu() {

        await this.menuButton.click();

    }

    // Verify About Option
    async verifyAboutOption() {

        await this.aboutButton.waitFor();

    }

    // Click About
    async clickAbout() {

        await this.aboutButton.click();

    }

    // Logout
    async logout() {

        await this.menuButton.click();

        await this.logoutButton.click();

    }

    // Reset Application State
    async resetAppState() {

        await this.menuButton.click();

        await this.resetAppStateButton.click();

    }

}

module.exports = { InventoryPage };
