import { test } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { ClaimsPage } from './ClaimsPage';

test.describe('Claims Module', () => {

    test('Create Claim Successfully', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const claimsPage = new ClaimsPage(page);

        const claimData = {
            event: 'Accommodation',
            currency: 'United States Dollar',
            remarks: 'Test claim'
        };

        await loginPage.navigate();

        await loginPage.login(
            'Admin',
            'admin123'
        );

        await claimsPage.openClaimsModule();

        await claimsPage.clickSubmitClaim();

        await claimsPage.selectEvent(
            claimData.event
        );

        await claimsPage.selectCurrency(
            claimData.currency
        );

        await claimsPage.enterRemarks(
            claimData.remarks
        );

        await claimsPage.submitClaim();

        await claimsPage.verifySuccessMessage();

        await claimsPage.openMyClaims();

        await claimsPage.verifyClaimExists(
            claimData.event,
            claimData.remarks
        );
    });
});