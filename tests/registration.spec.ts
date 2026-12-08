
import { test, expect } from '../fixtures/baseTest';
import { profileOptions } from '../test-data/registrationData';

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

});