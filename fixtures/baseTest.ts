
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';

type MyFixtures = {
    homePage: HomePage;
    loginPage: LoginPage;
    registrationPage: RegistrationPage;
};

export const test = base.extend<MyFixtures>({

    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);

    },
     registrationPage: async ({ page }, use) => {
        await use(new RegistrationPage(page));
    }
});

export { expect } from '@playwright/test';
