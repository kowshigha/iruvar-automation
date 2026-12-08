
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly loginHeading: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
   
this.loginHeading = page.getByRole('heading', {
            name: 'Welcome back',
            exact: true
        });

        this.emailInput = page.getByLabel('Email Address', {
            exact: true
        });

        this.passwordInput = page.locator('#password');

        this.loginButton = page.getByRole('button', {
            name: 'Sign in',
            exact: true
        });
    }

    async navigateToLoginPage() {
        await this.page.goto('/login');
    }
}
