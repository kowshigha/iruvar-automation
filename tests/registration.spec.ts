
import { test, expect } from '../fixtures/baseTest';
import { profileOptions } from '../test-data/registrationData';
import { registrationTestData } from '../test-data/registrationData';
import { invalidEmails } from '../test-data/registrationData';
import { passwordBoundaryData } from '../test-data/registrationData';

test.describe('Iruvar Registration Tests', () => {

    test.beforeEach(async ({ registrationPage }) => {
        await registrationPage.navigateToRegistrationPage();
    });

    test('REG_001 - Verify registration section URL', async ({ page }) => {
        await expect(page).toHaveURL('/#begin');
    });

    test('REG_002 - Verify registration section is visible', async ({ registrationPage }) => {
        await expect(registrationPage.registrationSection).toBeVisible();
    });

    test('REG_003 - Verify profile dropdown is visible', async ({ registrationPage, page }) => {

        console.log('Current URL:', page.url());

        console.log('Dropdown count:',
            await registrationPage.profileForDropdown.count()
        );

        await expect(registrationPage.profileForDropdown).toBeVisible();
    });
    test('REG_004 - Verify default profile selection', async ({ registrationPage }) => {
        await expect(registrationPage.profileForDropdown).toHaveValue('Self');
    });
    test('REG_005 - Verify all profile dropdown options', async ({ registrationPage }) => {
        await expect(
            registrationPage.profileForDropdown.locator('option')
        ).toHaveText([
            'Myself',
            'My son',
            'My daughter',
            'My brother',
            'My sister',
            'Relative / friend'
        ]);
    });

    for (const option of profileOptions) {

    test(`REG_006 - Verify profile selection: ${option.label}`, async ({ registrationPage }) => {

        await registrationPage.selectProfileFor(option.value);
        await expect(registrationPage.profileForDropdown)
            .toHaveValue(option.value);
    });
}

test('REG_007 - Verify gender buttons are visible', async ({ registrationPage, page }) => {

    console.log('Current URL:', page.url());
    console.log('Male button count:',
        await registrationPage.maleButton.count()
    );
    console.log('Female button count:',
        await registrationPage.femaleButton.count()
    );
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

    await expect(registrationPage.femaleButton)
        .toHaveAttribute('aria-pressed', 'true');

    await expect(registrationPage.maleButton)
        .toHaveAttribute('aria-pressed', 'false');

});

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

test('REG_020 - Verify empty email validation', async ({ registrationPage }) => {

    await registrationPage.enterEmail('');

    const isMissing = await registrationPage.emailInput.evaluate(
        (element: HTMLInputElement) => element.validity.valueMissing
    );

    expect(isMissing).toBe(true);
});

test('REG_021 - Verify invalid email format', async ({ registrationPage }) => {

    await registrationPage.enterEmail('invalidemail');

    const isInvalid = await registrationPage.emailInput.evaluate(
        (element: HTMLInputElement) => element.validity.typeMismatch
    );

    expect(isInvalid).toBe(true);
});

for (const email of invalidEmails) {

    test(`REG_022 - Verify invalid email: ${email}`, async ({ registrationPage }) => {

        await registrationPage.enterEmail(email);

        const isInvalid = await registrationPage.emailInput.evaluate(
            (element: HTMLInputElement) => element.validity.typeMismatch
        );

        expect(isInvalid).toBe(true);
    });
}

test('REG_023 - Verify empty password validation', async ({ registrationPage }) => {

    await registrationPage.enterPassword('');

    const isMissing = await registrationPage.passwordInput.evaluate(
        (element: HTMLInputElement) => element.validity.valueMissing
    );

    expect(isMissing).toBe(true);
});

for (const data of passwordBoundaryData) {

    test(`REG_024 - Verify password length: ${data.password.length}`, async ({ registrationPage }) => {

        await registrationPage.passwordInput.fill('');

        await registrationPage.passwordInput.pressSequentially(data.password);

        const isValid = await registrationPage.passwordInput.evaluate(
            (element: HTMLInputElement) => element.validity.valid
        );

        expect(isValid).toBe(data.expectedValid);

    });
}
test('REG_025 - Verify Create account button is visible', async ({ registrationPage }) => {

    await expect(registrationPage.createAccountButton).toBeVisible();
});

test('REG_026 - Verify Create account button text', async ({ registrationPage }) => {

    await expect(registrationPage.createAccountButton).toHaveText('Create account');
});

test('REG_027 - Verify Create account button type', async ({ registrationPage }) => {

    await expect(registrationPage.createAccountButton).toHaveAttribute('type', 'submit');
});

});