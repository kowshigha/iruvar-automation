
import { test, expect } from '../fixtures/baseTest';

test.describe('Iruvar Login Page Tests', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateToLoginPage();
    });

    test('LG_001 - Verify login page loads successfully', async ({ page }) => {
        await expect(page).toHaveURL('/login');
    });

    test('LG_002 - Verify login heading is visible', async ({ loginPage }) => {
        await expect(loginPage.loginHeading).toBeVisible();
    });

    test('LG_003 - Verify email field is visible', async ({ loginPage }) => {
        await expect(loginPage.emailInput).toBeVisible();
    });

    test('LG_004 - Verify password field is visible', async ({ loginPage }) => {
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('LG_005 - Verify Sign in button is visible', async ({ loginPage }) => {
        await expect(loginPage.loginButton).toBeVisible();
    });

});
