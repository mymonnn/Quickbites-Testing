import { test, expect } from '@playwright/test';

const path = require('path');
const assetsPath = path.join(__dirname, '..', 'test-assets');

const filesToUpload = [
  path.join(assetsPath, 'truffle-burger1.png'),
  path.join(assetsPath, 'truffle-burger2.png'),
  path.join(assetsPath, 'truffle-burger3.png'),
  path.join(assetsPath, 'truffle-burger4.png')
];

test('test', async ({ page }) => {

  await page.goto('https://quickbites-dashboard.vercel.app/');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.ADMIN_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('complementary').getByRole('link', { name: 'Create Menu' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Truffle Wagyu Burger');
  await page.getByRole('textbox', { name: 'Description' }).fill('A double-patty premium Wagyu beef burger topped with black truffle aioli, aged gruyère, and caramelized onions on a toasted brioche bun.');
  await page.getByRole('combobox').selectOption('MainDish');    // Category
  await page.getByPlaceholder('0').nth(0).fill('779');          // Price
  await page.getByPlaceholder('0.0').nth(0).fill('4.9');        // Rating
  await page.getByPlaceholder('0').nth(2).fill('850');          // Calories
  await page.getByPlaceholder('0').nth(3).fill('15');           // Min Time
  await page.getByPlaceholder('60').fill('25');                 // Max Time
  
  // Uploads food images
  await page.setInputFiles('input[type="file"] >> nth=0', filesToUpload[0]);
  await page.setInputFiles('input[type="file"] >> nth=1', filesToUpload[1]);
  await page.setInputFiles('input[type="file"] >> nth=2', filesToUpload[2]);
  await page.setInputFiles('input[type="file"] >> nth=3', filesToUpload[3]);

  await page.locator('.cursor-pointer.relative').click();       // Toggles "Add to recommendation"

  await page.getByRole('button', { name: 'Create' }).click();
  await expect(page.getByText('Product Added')).toBeVisible();

  await page.getByRole('complementary').getByRole('link', { name: 'View Menu' }).click();
  await expect(page.getByRole('cell', { name: 'Truffle Wagyu Burger' }).nth(0)).toBeVisible();

  await page.goto('https://quickbites-website.vercel.app/?table=2');
  await expect(page.getByRole('link', { name: 'Truffle Wagyu Burger Truffle' }).nth(0)).toBeVisible();
});

// npx playwright test tests/TC10_create-menu.spec.js --project="Microsoft Edge" --headed