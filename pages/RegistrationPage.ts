
import { Page, Locator } from '@playwright/test';

export class RegistrationPage {

    readonly page: Page;
    readonly registrationSection: Locator;
    readonly profileForDropdown: Locator;
    readonly maleButton: Locator;
    readonly femaleButton: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly passwordToggle: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.registrationSection = page.locator('#begin');
        this.profileForDropdown = page.locator('#homepage-profile-for');

        this.maleButton = this.registrationSection.getByRole('button', {
            name: 'Male',
            exact: true
        });

        this.femaleButton = this.registrationSection.getByRole('button', {
            name: 'Female',
            exact: true
        });

        this.emailInput = page.locator('#homepage-register-email');
        this.passwordInput = page.locator('#homepage-register-password');

        this.passwordToggle = this.registrationSection.getByRole('button', {
            name: /^(Show|Hide) password$/
        });

        this.createAccountButton = this.registrationSection.getByRole('button', {
            name: 'Create account',
            exact: true
        });
    }

    // Navigation

    async navigateToRegistrationPage(): Promise<void> {
        await this.page.goto('/#begin');
    }

    // User actions

    async selectProfileFor(value: string): Promise<void> {
        await this.profileForDropdown.selectOption(value);
    }

    async selectGender(gender: 'Male' | 'Female'): Promise<void> {
        const genderButton = gender === 'Male'
            ? this.maleButton
            : this.femaleButton;

        await genderButton.click();
    }

    async enterEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async typePassword(password: string): Promise<void> {
        await this.passwordInput.fill('');
        await this.passwordInput.pressSequentially(password);
    }

    async togglePasswordVisibility(): Promise<void> {
        await this.passwordToggle.click();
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

    // Password validation methods

    async isPasswordMissing(): Promise<boolean> {
        return await this.passwordInput.evaluate(
            (element: HTMLInputElement) => element.validity.valueMissing
        );
    }

    async isPasswordValid(): Promise<boolean> {
        return await this.passwordInput.evaluate(
            (element: HTMLInputElement) => element.validity.valid
        );
    }
}
