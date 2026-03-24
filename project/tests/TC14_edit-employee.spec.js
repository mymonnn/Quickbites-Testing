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

  /* Edit the last created employee (null) */
  await page.getByRole('complementary').getByRole('link', { name: 'Employee List' }).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).last().click();
  await expect(page.getByRole('textbox').nth(0)).toHaveValue('null'); // Loads data from the server first
  await page.getByRole('textbox').nth(0).fill('Diavolo');
  await page.getByRole('textbox').nth(1).fill('Doppio');
  await page.getByRole('textbox').nth(2).fill(uniqueEmail);
  await page.getByRole('textbox').nth(3).fill('software_testing');
  await page.getByRole('textbox').nth(4).fill('0805388888');
  await page.getByRole('combobox').selectOption('THA');
  await page.getByRole('textbox').nth(5).fill('เลขที่ 1 ถนนประชานิเวศน์ 3 ตำบลท่าทราย');
  await page.getByRole('textbox').nth(6).fill('นนทบุรี');
  await page.getByRole('textbox').nth(7).fill('11000');
  await page.setInputFiles('input[type="file"] >> nth=0', filesToUpload[0]);
  await page.getByRole('button', { name: 'Update Employee' }).click();
  await expect(page.getByText('Staff updated successfully')).toBeVisible();
});

// npx playwright test tests/TC14_edit-employee.spec.js --project="Microsoft Edge" --headed