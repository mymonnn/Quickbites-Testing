import { test, expect } from '@playwright/test';

let table_number = 9;

test('test', async ({ page }) => {
  /* Precondition: Open Table 9 in Quickbites Dashboard */
  await page.goto('https://quickbites-dashboard.vercel.app');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.DUMMY_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.DUMMY_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByRole('button', { name: 'Open', exact: true }).nth(table_number - 1).click();
  await expect(page.getByText(`Table ${table_number} is now open.`)).toBeVisible();
  
  /* User orders food */
  await page.goto(`https://quickbites-website.vercel.app/?table=${table_number}`);
  await page.getByRole('link', { name: 'Beef Steak with Peppercorn' }).click();
  await page.getByRole('button', { name: '฿ 259 ADD TO CART' }).click();
  await page.getByRole('button', { name: '1 In cart ฿' }).click();
  await page.getByRole('link', { name: 'CHECKOUT' }).click();
  await page.getByRole('button', { name: '1 Order Check Bill ฿' }).click();
  await page.getByRole('link', { name: 'Confirm Payment' }).click();
  await expect(page.getByText('Bill checked! Grand Total: ฿')).toBeVisible();
  await expect(page.getByText('Thank you for dining with us!You’ve made our day sweeter! Thank you for')).toBeVisible();
});

// npx playwright test tests/TC09_check-bill.spec.js --project="Microsoft Edge" --headed