
import { test, expect } from '../fixtures/baseTest';
import { profileOptions } from '../test-data/registrationData';
import { registrationTestData } from '../test-data/registrationData';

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


});