import { test, expect } from '@playwright/test';

const path = require('path');
const assetsPath = path.join(__dirname, '..', 'test-assets');

const filesToUpload = [
  path.join(assetsPath, 'abbacchio-tea1.png'),
  path.join(assetsPath, 'abbacchio-tea2.png'),
  path.join(assetsPath, 'abbacchio-tea3.png'),
  path.join(assetsPath, 'abbacchio-tea4.png')
];

test('test', async ({ page }) => {

  await page.goto('https://quickbites-dashboard.vercel.app/');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.ADMIN_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  /* Precondition: Create a dummy food to edit later. */
  await page.getByRole('complementary').getByRole('link', { name: 'Create Menu' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('null');
  await page.getByRole('textbox', { name: 'Description' }).fill('null');
  await page.getByRole('combobox').selectOption('MainDish');    // Category
  await page.getByPlaceholder('0').nth(0).fill('0');            // Price
  await page.getByPlaceholder('0.0').nth(0).fill('0');          // Rating
  await page.getByPlaceholder('0').nth(2).fill('0');            // Calories
  await page.getByPlaceholder('0').nth(3).fill('0');            // Min Time
  await page.getByPlaceholder('60').fill('0');                  // Max Time
  await page.getByRole('button', { name: 'Create' }).click();
  await expect(page.getByText('Product Added')).toBeVisible();

  /* Edit the last created food (null) */
  await page.getByRole('complementary').getByRole('link', { name: 'View Menu' }).click();
  await page.locator('tr').last().locator('td:nth-child(9) .flex a').click();
  await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('null'); // Loads data from the server first
  await page.getByRole('textbox', { name: 'Name' }).fill('Abbacchio’s Tea');
  await page.getByRole('textbox', { name: 'Description' }).fill('A warm, golden vintage infusion with saline undertones and citrus notes, finished with a sharp, acerbic bite. Best enjoyed in a single gulp.');
  await page.getByRole('combobox').selectOption('Drinks');  // Category
  await page.getByPlaceholder('0').nth(0).fill('199');      // Price
  await page.getByPlaceholder('0.0').nth(0).fill('4.4');    // Rating
  await page.getByPlaceholder('0').nth(2).fill('15');       // Calories
  await page.getByPlaceholder('0').nth(3).fill('1');        // Min Time
  await page.getByPlaceholder('60').fill('3');              // Max Time
  await page.locator('.cursor-pointer.relative').click();   // Toggles "Add to recommendation"
  await page.setInputFiles('input[type="file"] >> nth=0', filesToUpload[0]);
  await page.setInputFiles('input[type="file"] >> nth=1', filesToUpload[1]);
  await page.setInputFiles('input[type="file"] >> nth=2', filesToUpload[2]);
  await page.setInputFiles('input[type="file"] >> nth=3', filesToUpload[3]);

  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.getByText('Product Updated')).toBeVisible();

  await page.getByRole('complementary').getByRole('link', { name: 'View Menu' }).click();
  await expect(page.getByRole('cell', { name: 'Abbacchio’s Tea' }).nth(0)).toBeVisible();
});

// npx playwright test tests/TC11_edit-menu.spec.js --project="Microsoft Edge" --headed