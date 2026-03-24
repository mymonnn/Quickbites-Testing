import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  /* Login with Employee Account */
  await page.goto('https://quickbites-dashboard.vercel.app/');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.DUMMY_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.DUMMY_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  /* Order > Table 9 > Delete */
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByRole('button', { name: 'X' }).nth(8).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByText('Table 9 has been deleted')).toBeVisible();
});

// npx playwright test tests/TC04_delete-table.spec.js --project="Microsoft Edge" --headed