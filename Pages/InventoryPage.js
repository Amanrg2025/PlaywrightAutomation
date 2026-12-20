
class InventoryPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.inventoryTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutButton = page.locator('#logout_sidebar_link');
    }

    // Verify inventory page
    async verifyInventoryPage() {
        await this.inventoryTitle.waitFor();
    }

    // Get product count
    async getProductCount() {
        return await this.inventoryItems.count();
    }

    // Logout functionality
    async logout() {
        await this.menuButton.click();
        await this.logoutButton.click();
    }
}

module.exports = { InventoryPage };
