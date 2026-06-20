// Login Test for OrangeHRM demo
import { test } from '@playwright/test';

// Login to OrangeHRM demo application using valid credentials and verify successful login
test('Login to OrangeHRM demo with valid credentials', async ({ page }) => {
    // Navigate to the OrangeHRM demo login page
    await page.goto('/');
    // Fill in the username and password fields
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    // Click the login button
    await page.getByRole('button', { name: 'Login' }).click();
    // Verify that the URL contains 'dashboard' indicating a successful login
    await page.waitForURL(/dashboard/i);
});

// Click PIM from logged in homepage and verify that the PIM page loads successfully
test('Navigate to PIM module and verify page load', async ({ page }) => {
    // Navigate to the OrangeHRM demo login page    
    await page.goto('/');
    // Fill in the username and password fields
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    // Click the login button
    await page.getByRole('button', { name: 'Login' }).click();
    // Click on the PIM module link
    await page.getByRole('link', { name: 'PIM' }).click();
    // Verify that the URL contains 'pim' indicating the PIM page has loaded
    await page.waitForURL(/pim/i);
});

// Add employee in PIM module and verify that the employee is added successfully
test('Add employee in PIM module and verify addition', async ({ page }) => {
    // Navigate to the OrangeHRM demo login page    
    await page.goto('/');
    // Fill in the username and password fields
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    // Click the login button
    await page.getByRole('button', { name: 'Login' }).click();
    // Click on the PIM module link
    await page.getByRole('link', { name: 'PIM' }).click();
    // Click on the Add Employee button
    await page.getByRole('button', { name: 'Add Employee' }).click();
    // Fill in the employee details
    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Last Name').fill('Doe');
    // Click the Save button
    await page.getByRole('button', { name: 'Save' }).click();
    // Verify that the employee details page is displayed with the correct name
    await page.waitForURL(/pim\/viewEmployee\/empNumber/i);
    await page.getByRole('heading', { name: 'Personal Details' }).isVisible();
    await page.getByText('John Doe').isVisible();
});

