import { Page, expect } from '@playwright/test';

export class ClaimsPage {

    constructor(private page: Page) {}

    async openClaimsModule() {
        await this.page.getByRole('link', { name: 'Claim' }).click();
    }

    async clickSubmitClaim() {
        await this.page.getByRole('link', {name: 'Submit Claim'}).click();
        await this.page.pause();
    }

    async selectEvent(eventName: string) {
        await this.page.locator('.oxd-select-text').first().click();

        await this.page.getByRole('option', {
            name: eventName
        }).click();
    }

    async selectCurrency(currency: string) {
        await this.page.locator('.oxd-select-text').nth(1).click();

        await this.page.getByRole('option', {
            name: currency
        }).click();
    }

    async enterRemarks(remarks: string) {
        await this.page.locator('textarea').fill(remarks);
    }

    async submitClaim() {
        await this.page.getByRole('button', {name: ' Create '}).click();
    }

    async verifySuccessMessage() {
        await expect(
            this.page.locator('.oxd-toast')
        ).toContainText(/success/i);
    }

    async openMyClaims() {
        await this.page.getByRole('link', {name: /My Claims/i}).click();
    }

    async verifyClaimExists(
        eventName: string,
        remarks: string
    ) {
        await expect(
            this.page.locator('body')
        ).toContainText(eventName);

        await expect(
            this.page.locator('body')
        ).toContainText(remarks);
    }
}