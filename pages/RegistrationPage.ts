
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
        });        this.emailInput = page.locator('#homepage-register-email');

        this.passwordInput = page.locator('#homepage-register-password');

        this.passwordToggle = this.registrationSection.getByRole('button', {
            name: /^(Show|Hide) password$/
        });
        this.createAccountButton = this.registrationSection.getByRole('button', {
    name: 'Create account',
    exact: true
});
    }

    async navigateToRegistrationPage() {
        await this.page.goto('/#begin');
    }

    async selectProfileFor(value: string) {
        await this.profileForDropdown.selectOption(value);
    }

    async selectGender(gender: 'Male' | 'Female') {
        await this.registrationSection.getByRole('button', {
            name: gender,
            exact: true
        }).click();
    }

    async enterEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async togglePasswordVisibility() {
        await this.passwordToggle.click();    }
}
