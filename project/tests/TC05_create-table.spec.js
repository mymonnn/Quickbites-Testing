import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  /* Login with Employee Account */
  await page.goto('https://quickbites-dashboard.vercel.app/');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.DUMMY_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.DUMMY_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  /* Activate Dark Mode to prevent the glitch of not seeing the input of table number */
  await page.getByRole('button', { name: 'close' }).click();
  await page.locator('div').nth(5).click();
  
  /* Order > Create Table 9 */
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByText('Add new Table').click();
  await page.getByPlaceholder('Enter table number').fill('9');
  await page.getByRole('button', { name: 'Add Table' }).click();
  await expect(page.getByText('Table 9 has been created.')).toBeVisible();
});

// npx playwright test tests/TC05_create-table.spec.js --project="Microsoft Edge" --headed