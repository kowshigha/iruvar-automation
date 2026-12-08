
import { test, expect } from '../fixtures/baseTest';

test.describe('Iruvar Homepage Tests', () => {

    test.beforeEach(async ({ homePage }) => {
        await homePage.navigateToHomePage();
    });

    test('HP_001 - Verify homepage loads successfully', async ({ page }) => {
        await expect(page).toHaveURL('/');
    });

    test('HP_002 - Verify Iruvar logo is visible', async ({ homePage }) => {
        await expect(homePage.logo).toBeVisible();
    });

    test('HP_003 - Verify main navigation is visible', async ({ homePage }) => {
        await expect(homePage.navigation).toBeVisible();
    });

    test('HP_004 - Verify Member login link is visible', async ({ homePage }) => {
        await expect(homePage.loginLink).toBeVisible();
    });

    test('HP_005 - Verify Register link is visible', async ({ homePage }) => {
        await expect(homePage.registrationLink).toBeVisible();
    });

    test('HP_006 - Verify Login page navigation', async ({ homePage, page }) => {
        await homePage.clickLogin();
        await expect(page).toHaveURL('/login');
    });

    test('HP_007 - Verify Register section navigation', async ({ homePage, page }) => {
        await homePage.clickRegister();
        await expect(page).toHaveURL('/#begin');
        await expect(page.locator('#begin')).toBeInViewport();
    });

});
