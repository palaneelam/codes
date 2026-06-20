import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    readonly usernameInput = () =>
        this.page.getByPlaceholder('Username');

    readonly passwordInput = () =>
        this.page.getByPlaceholder('Password');

    readonly loginButton = () =>
        this.page.getByRole('button', { name: 'Login' });

    async navigate() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.usernameInput().fill(username);
        await this.passwordInput().fill(password);
        await this.loginButton().click();

        await expect(this.page).toHaveURL(/dashboard/i);
    }
}