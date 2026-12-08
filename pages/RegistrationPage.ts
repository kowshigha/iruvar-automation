
import { Page, Locator } from '@playwright/test';

export class RegistrationPage {

    readonly page: Page;
    readonly registrationSection: Locator;
    readonly profileForDropdown: Locator;
       readonly maleButton: Locator;
    readonly femaleButton: Locator;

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
           
    }

    async navigateToRegistrationPage() {
        await this.page.goto('/#begin');
    }
            async selectProfileFor(value: string) {
        await this.profileForDropdown.selectOption(value);// Reusable method 
    }

        async selectGender(gender: 'Male' | 'Female') {
        await this.registrationSection.getByRole('button', {
            name: gender,
            exact: true
        }).click();
    }
}
