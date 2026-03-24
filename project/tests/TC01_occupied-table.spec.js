import { test, expect } from '@playwright/test';

let table_number = 1;

test('test', async ({ page }) => {
  /* Login with Employee Account */
  await page.goto('https://quickbites-dashboard.vercel.app');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.DUMMY_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.DUMMY_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  /* Order > Table 1 > Close */
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByRole('button', { name: 'Close', exact: true }).nth(table_number-1).click();
  await expect(page.getByText(`Table ${table_number} has been cleared.`)).toBeVisible();

  /* Access Table 1 in Customer Interface */
  await page.goto(`https://quickbites-website.vercel.app/?table=${table_number}`);
  await expect(page.getByText('The table is currently')).toBeVisible();
});

// npx playwright test tests/TC01_occupied-table.spec.js --project="Microsoft Edge" --headed