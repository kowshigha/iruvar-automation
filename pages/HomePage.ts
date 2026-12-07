
import { Page, Locator } from '@playwright/test';

export class HomePage {

    readonly page: Page;
    readonly logo: Locator;
    readonly navigation: Locator;
    readonly loginLink: Locator;
    readonly registrationLink: Locator;

    constructor(page: Page) {
        this.page=page;
        this.logo = page.getByRole('banner').getByAltText('Iruvar', { exact: true });
        this.navigation = page.getByRole('navigation', 
            {name: 'Main navigation'

            });

            this.loginLink = page.getByRole('banner')
            .getByRole('link', {
                name: 'Member login',
                exact: true
            });

        this.registrationLink = page.getByRole('banner')
            .getByRole('link', {
                name: 'Register',
                exact: true
            });
    }
    async clickLogin() {
        await this.loginLink.click();
}

    async clickRegister() {
        await this.registrationLink.click();
}
    async navigateToHomePage() {
        await this.page.goto('/'); // reusable method
    }

}


