import { test, expect } from '@playwright/test';

test('verify Playwright setup loads OrangeHRM demo page', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/opensource-demo.orangehrmlive.com/);
  await expect(page).toHaveTitle(/OrangeHRM/);
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
});

