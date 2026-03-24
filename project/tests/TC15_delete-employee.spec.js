import { test, expect } from '@playwright/test';

const path = require('path');
const assetsPath = path.join(__dirname, '..', 'test-assets');
const filesToUpload = [path.join(assetsPath, 'profile-diavolo.jpg')];

const uniqueEmail = `dummy${Date.now()}@softwaretesting.com`;

test('test', async ({ page }) => {
  await page.goto('https://quickbites-dashboard.vercel.app/');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.ADMIN_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  
  /* Precondition: Create a dummy employee to edit later. */
  await page.getByRole('complementary').getByRole('link', { name: 'Add Employee' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('null');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('null');
  await page.getByRole('textbox', { name: 'Email' }).fill(uniqueEmail);
  await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('0000000000');
  await page.getByRole('combobox').selectOption('THA');
  await page.getByRole('textbox', { name: 'Address' }).fill('null');
  await page.getByRole('textbox', { name: 'City' }).fill('null');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('null');
  await page.getByRole('button', { name: 'Add Employee' }).click();
  await expect(page.getByText('Staff registered successfully')).toBeVisible();

  /* Delete the last created employee (null) */
  await page.getByRole('complementary').getByRole('link', { name: 'Employee List' }).click();
  await page.locator('tr').last().locator('td:nth-child(5) > .flex > .lucide.lucide-trash').click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByText('Staff removed successfully')).toBeVisible();
});

// npx playwright test tests/TC15_delete-employee.spec.js --project="Microsoft Edge" --headed