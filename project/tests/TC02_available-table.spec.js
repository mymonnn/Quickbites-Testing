import { test, expect } from '@playwright/test';

let table_number = 2;

test('test', async ({ page }) => {
  /* Login with Employee Account */
  await page.goto('https://quickbites-dashboard.vercel.app');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.DUMMY_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.DUMMY_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();

  /* Order > Table 2 > Open */
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByRole('button', { name: 'Open', exact: true }).nth(table_number-1).click();
  await expect(page.getByText(`Table ${table_number} is now open.`)).toBeVisible();

  /* Access Table 2 in Customer Interface */
  await page.goto(`https://quickbites-website.vercel.app/?table=${table_number}`);
  await expect(page.getByText('The table is currently')).not.toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Search for food...' })).toBeVisible();
  // UI elements should be displayed if a table is accessible; though not a good approach, should've used API.
});

// npx playwright test tests/TC02_available-table.spec.js --project="Microsoft Edge" --headed