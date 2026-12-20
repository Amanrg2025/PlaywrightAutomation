
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../Pages/LoginPage');
const { InventoryPage } = require('../Pages/InventoryPage');
const { AboutPage } = require('../Pages/AboutPage');

test.describe('SauceDemo About Page Tests', () => {

    let loginPage;
    let inventoryPage;
    let aboutPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        aboutPage = new AboutPage(page);

        await loginPage.openWebsite();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

    });

    test('TC01 - Verify About Menu Option', async () => {

        await inventoryPage.openMenu();

        await expect(inventoryPage.aboutButton)
            .toBeVisible();

    });

    test('TC02 - Verify About Link', async () => {

        await inventoryPage.openMenu();

        await inventoryPage.verifyAboutOption();

        await expect(inventoryPage.aboutButton)
            .toHaveText('About');

    });

    test('TC03 - Verify About Page Navigation', async ({ page }) => {

        await inventoryPage.openMenu();

        await inventoryPage.clickAbout();

        await expect(page).toHaveURL('https://saucelabs.com/');

    });

    test('TC04 - Verifyy About Page Title', async ({ page }) => {

        await inventoryPage.openMenu();

        await inventoryPage.clickAbout();

        await expect(page).toHaveTitle(/Sauce Labs/i);

    });

});
