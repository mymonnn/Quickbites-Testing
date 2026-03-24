import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://quickbites-dashboard.vercel.app/');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.ADMIN_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.ADMIN_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  
  /* Precondition: Create a dummy food to delete later. */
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
  
  /* Delete the last created food (null) */
  await page.getByRole('complementary').getByRole('link', { name: 'View Menu' }).click();
  await page.locator('tr').last().locator('td:nth-child(9) .flex > .lucide.lucide-trash').click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByText('Product Removed')).toBeVisible();
});

// npx playwright test tests/TC12_delete-menu.spec.js --project="Microsoft Edge" --headed