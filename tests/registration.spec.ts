
import { test, expect } from '../fixtures/baseTest';

import {
    profileOptions,
    registrationTestData,
    invalidEmails,
    passwordBoundaryData
} from '../test-data/registrationData';

test.describe('Iruvar Registration Tests', () => {

    test.beforeEach(async ({ registrationPage }) => {
        await registrationPage.navigateToRegistrationPage();
    });

    // Registration navigation

    test('REG_001 - Verify registration section URL', async ({ page }) => {
        await expect(page).toHaveURL('/#begin');
    });

    test('REG_002 - Verify registration section is visible', async ({ registrationPage }) => {
        await expect(registrationPage.registrationSection).toBeVisible();
    });

    // Profile dropdown validation

    test('REG_003 - Verify profile dropdown is visible', async ({ registrationPage }) => {
        await expect(registrationPage.profileForDropdown).toBeVisible();
    });

    test('REG_004 - Verify default profile selection', async ({ registrationPage }) => {
        await expect(registrationPage.profileForDropdown).toHaveValue('Self');
    });

    test('REG_005 - Verify all profile dropdown options', async ({ registrationPage }) => {

        const expectedOptions = profileOptions.map(option => option.label);

        await expect(
            registrationPage.profileForDropdown.locator('option')
        ).toHaveText(expectedOptions);
    });

    for (const option of profileOptions) {

        test(`${option.id} - Verify profile selection: ${option.label}`, async ({ registrationPage }) => {

            await registrationPage.selectProfileFor(option.value);

            await expect(registrationPage.profileForDropdown)
                .toHaveValue(option.value);
        });
    }

    // Gender validation

    test('REG_007 - Verify gender buttons are visible', async ({ registrationPage }) => {

        await expect(registrationPage.maleButton).toBeVisible();
        await expect(registrationPage.femaleButton).toBeVisible();
    });

    test('REG_008 - Verify default gender selection', async ({ registrationPage }) => {

        await expect(registrationPage.maleButton)
            .toHaveAttribute('aria-pressed', 'true');

        await expect(registrationPage.femaleButton)
            .toHaveAttribute('aria-pressed', 'false');
    });

    test('REG_009 - Verify Male selection', async ({ registrationPage }) => {

        await registrationPage.selectGender('Female');
        await registrationPage.selectGender('Male');

        await expect(registrationPage.maleButton)
            .toHaveAttribute('aria-pressed', 'true');

        await expect(registrationPage.femaleButton)
            .toHaveAttribute('aria-pressed', 'false');
    });

    test('REG_010 - Verify Female selection', async ({ registrationPage }) => {

        await registrationPage.selectGender('Female');

        await expect(registrationPage.maleButton)
            .toHaveAttribute('aria-pressed', 'false');

        await expect(registrationPage.femaleButton)
            .toHaveAttribute('aria-pressed', 'true');
    });

    // Email field validation

    test('REG_011 - Verify email field is visible', async ({ registrationPage }) => {
        await expect(registrationPage.emailInput).toBeVisible();
    });

    test('REG_012 - Verify email field accepts input', async ({ registrationPage }) => {

        await registrationPage.enterEmail(registrationTestData.email);

        await expect(registrationPage.emailInput)
            .toHaveValue(registrationTestData.email);
    });

    test('REG_013 - Verify email field is mandatory', async ({ registrationPage }) => {

        await expect(registrationPage.emailInput)
            .toHaveAttribute('required', '');
    });

    // Password field validation

    test('REG_014 - Verify password field is visible', async ({ registrationPage }) => {
        await expect(registrationPage.passwordInput).toBeVisible();
    });

    test('REG_015 - Verify password field accepts input', async ({ registrationPage }) => {

        await registrationPage.enterPassword(registrationTestData.password);

        await expect(registrationPage.passwordInput)
            .toHaveValue(registrationTestData.password);
    });

    test('REG_016 - Verify password is masked by default', async ({ registrationPage }) => {

        await expect(registrationPage.passwordInput)
            .toHaveAttribute('type', 'password');
    });

    test('REG_017 - Verify password minimum length', async ({ registrationPage }) => {

        await expect(registrationPage.passwordInput)
            .toHaveAttribute('minlength', '8');
    });

    test('REG_018 - Verify password field is mandatory', async ({ registrationPage }) => {

        await expect(registrationPage.passwordInput)
            .toHaveAttribute('required', '');
    });

    test('REG_019 - Verify show and hide password functionality', async ({ registrationPage }) => {

        await registrationPage.enterPassword(registrationTestData.password);

        await registrationPage.togglePasswordVisibility();

        await expect(registrationPage.passwordInput)
            .toHaveAttribute('type', 'text');

        await registrationPage.togglePasswordVisibility();

        await expect(registrationPage.passwordInput)
            .toHaveAttribute('type', 'password');
    });

    // Negative email validation

    test('REG_020 - Verify empty email validation', async ({ registrationPage }) => {

        await registrationPage.enterEmail('');

        expect(await registrationPage.isEmailMissing()).toBe(true);
    });

    for (const data of invalidEmails) {

        test(`${data.id} - Verify invalid email: ${data.email}`, async ({ registrationPage }) => {

            await registrationPage.enterEmail(data.email);

            expect(await registrationPage.isEmailInvalid()).toBe(true);
        });
    }

    // Negative password validation

    test('REG_023 - Verify empty password validation', async ({ registrationPage }) => {

        await registrationPage.enterPassword('');

        expect(await registrationPage.isPasswordMissing()).toBe(true);
    });

    // Password Boundary Value Analysis

    for (const data of passwordBoundaryData) {

        test(`${data.id} - Verify password length: ${data.password.length}`, async ({ registrationPage }) => {

            await registrationPage.typePassword(data.password);

            expect(await registrationPage.isPasswordValid())
                .toBe(data.expectedValid);
        });
    }

    // Create account button validation

    test('REG_025 - Verify Create account button is visible', async ({ registrationPage }) => {
        await expect(registrationPage.createAccountButton).toBeVisible();
    });

    test('REG_026 - Verify Create account button text', async ({ registrationPage }) => {

        await expect(registrationPage.createAccountButton)
            .toHaveText('Create account');
    });

    test('REG_027 - Verify Create account button type', async ({ registrationPage }) => {

        await expect(registrationPage.createAccountButton)
            .toHaveAttribute('type', 'submit');
    });

});
