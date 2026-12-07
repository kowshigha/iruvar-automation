
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';


   let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.navigateToHomePage();
    });

test('HP_001 - Verify homepage loads successfully', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();

    await expect(page).toHaveURL('/');

});

test('HP_002 - Verify Iruvar logo is visible', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();

    await expect(homePage.logo).toBeVisible();

});
test('HP_003 - Verify main navigation is visible', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();

    await expect(homePage.navigation).toBeVisible();

});


test('HP_004 - Verify Member login link is visible', async () => {

    await expect(homePage.loginLink).toBeVisible();

});

test('HP_005 - Verify Register link is visible', async () => {

    await expect(homePage.registrationLink).toBeVisible();

});

test('HP_006 - Verify Login page navigation', async ({ page }) => {

    await homePage.clickLogin();

    await expect(page).toHaveURL('/login');

});

test('HP_007 - Verify Register section navigation', async ({ page }) => {

    await homePage.clickRegister();

    await expect(page).toHaveURL('/#begin');

    await expect(page.locator('#begin')).toBeInViewport();

});