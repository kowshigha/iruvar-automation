
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly loginHeading: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly emailErrorMessage: Locator;
    readonly passwordErrorMessage: Locator;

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
        this.emailErrorMessage = page.getByText(
    'Please enter a valid email address',
    { exact: true }
);

this.passwordErrorMessage = page.getByText(
    'Password is required',
    { exact: true }
);
    }

    // Navigation

    async navigateToLoginPage(): Promise<void> {
        await this.page.goto('/login');
    }

    // User actions

    async enterEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    // Email validation methods

    async isEmailMissing(): Promise<boolean> {
        return await this.emailInput.evaluate(
            (element: HTMLInputElement) => element.validity.valueMissing
        );
    }

    async isEmailInvalid(): Promise<boolean> {
        return await this.emailInput.evaluate(
            (element: HTMLInputElement) => element.validity.typeMismatch
        );
    }

    async isEmailValid(): Promise<boolean> {
        return await this.emailInput.evaluate(
            (element: HTMLInputElement) => element.validity.valid
        );
    }

    // Password validation methods

    async isPasswordMissing(): Promise<boolean> {
        return await this.passwordInput.evaluate(
            (element: HTMLInputElement) => element.validity.valueMissing
        );
    }
    async clickSignIn(): Promise<void> {
    await this.loginButton.click();
}
}
