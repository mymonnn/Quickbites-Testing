import { test, expect } from '@playwright/test';

const path = require('path');
const assetsPath = path.join(__dirname, '..', 'test-assets');
const filesToUpload = [path.join(assetsPath, 'profile-giorno.webp')];

const uniqueEmail = `dummy${Date.now()}@softwaretesting.com`;

test('test', async ({ page }) => {
  await page.goto('https://quickbites-dashboard.vercel.app/');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.ADMIN_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  
  /* Add Employee */
  await page.getByRole('complementary').getByRole('link', { name: 'Add Employee' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Giorno');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Giovanna');
  await page.getByRole('textbox', { name: 'Email' }).fill(uniqueEmail);
  await page.getByRole('textbox', { name: 'Password' }).fill('software_testing');
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('0876122222');
  await page.getByRole('combobox').selectOption('THA');
  await page.getByRole('textbox', { name: 'Address' }).fill('เลขที่ 1 ถนนประชานิเวศน์ 3 ตำบลท่าทราย');
  await page.getByRole('textbox', { name: 'City' }).fill('นนทบุรี');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('11000');
  await page.setInputFiles('input[type="file"] >> nth=0', filesToUpload[0]);
  await page.getByRole('button', { name: 'Add Employee' }).click();
  await expect(page.getByText('Staff registered successfully')).toBeVisible();

  /* Check Employee */
  await page.getByRole('complementary').getByRole('link', { name: 'Employee List' }).click();
  await expect(page.getByText('Giorno Giovanna')).toBeVisible();
});

// npx playwright test tests/TC13_create-employee.spec.js --project="Microsoft Edge" --headed