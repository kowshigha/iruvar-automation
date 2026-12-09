
import { test, expect } from '../fixtures/baseTest';
import loginTestData from '../test-data/loginData.json';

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

    test('LG_006 - Verify email field accepts input', async ({ loginPage }) => {
        await loginPage.enterEmail(loginTestData.email);

        await expect(loginPage.emailInput)
            .toHaveValue(loginTestData.email);
    });

    test('LG_007 - Verify password field accepts input', async ({ loginPage }) => {
        await loginPage.enterPassword(loginTestData.password);

        await expect(loginPage.passwordInput)
            .toHaveValue(loginTestData.password);
    });

test('LG_008 - Verify empty email validation message', async ({ loginPage }) => {

    await loginPage.enterEmail('');
    await loginPage.enterPassword(loginTestData.password);
    await loginPage.clickSignIn();

    await expect(loginPage.emailErrorMessage).toBeVisible();
});

test('LG_009 - Verify empty password validation message', async ({ loginPage }) => {

    await loginPage.enterEmail(loginTestData.email);
    await loginPage.enterPassword('');
    await loginPage.clickSignIn();

    await expect(loginPage.passwordErrorMessage).toBeVisible();
});

    test('LG_010 - Verify password is masked by default', async ({ loginPage }) => {
        await expect(loginPage.passwordInput)
            .toHaveAttribute('type', 'password');
    });
        for (const data of loginTestData.invalidEmails) {
        test(`${data.id} - Verify invalid email: ${data.email}`, async ({ loginPage }) => {

            await loginPage.enterEmail(data.email);

            expect(await loginPage.isEmailInvalid())
                .toBe(true);
        });
    }    test('LG_012 - Verify valid email format', async ({ loginPage }) => {

        await loginPage.enterEmail(loginTestData.email);

        expect(await loginPage.isEmailValid())
            .toBe(true);
    });

    test('LG_013 - Verify Sign in button text', async ({ loginPage }) => {

        await expect(loginPage.loginButton)
            .toHaveText('Sign in');
    });
    test('LG_014 - Verify Sign in button type', async ({ loginPage }) => {

        await expect(loginPage.loginButton)
            .toHaveAttribute('type', 'submit');
    });

});
