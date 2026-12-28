
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../Pages/LoginPage');
const { InventoryPage } = require('../Pages/InventoryPage');

test.describe('SauceDemo POM Automation', () => {

    let loginPage;
    let inventoryPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        await loginPage.openWebsite();

    });

    test('Verify Loginnn Successfully', async ({ page }) => {

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        await expect(page).toHaveURL(/inventory.html/);

        await expect(inventoryPage.inventoryTitle)
            .toHaveText('Products');

    });

    test('Verify Products Display', async ({ page }) => {

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        await inventoryPage.verifyInventoryPage();

        const count = await inventoryPage.getProductCount();

        expect(count).toBe(6);

    });

    test('Verify Logout Successfully', async ({ page }) => {

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        await inventoryPage.logout();

        await expect(page).toHaveURL('https://www.saucedemo.com/');

        await expect(loginPage.loginButton).toBeVisible();

    });

});
