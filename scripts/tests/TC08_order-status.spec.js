import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  /* Precondition: Open Table 8 in Quickbites Dashboard */
  await page.goto('https://quickbites-dashboard.vercel.app');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.DUMMY_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.DUMMY_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByRole('button', { name: 'Open', exact: true }).nth(7).click();
  await expect(page.getByText("Table 8 is now open.")).toBeVisible();
  
  /* User orders food */
  await page.goto("https://quickbites-website.vercel.app/?table=8");
  await page.getByRole('link', { name: 'Beef Steak with Peppercorn' }).click();         
  await page.getByRole('button', { name: '฿ 259 ADD TO CART' }).click();                             
  await page.getByRole('button', { name: '1 In cart ฿' }).click();                      
  await page.getByRole('link', { name: 'CHECKOUT' }).click();                           
  await expect(page.getByText('Ordering').nth(0)).toBeVisible();
  
  /* Changes order status of Table 8 in Dashboard */
  await page.goto('https://quickbites-dashboard.vercel.app');
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByText('XAvailableOpenClose8').click();
  await page.getByRole('combobox').nth(0).selectOption('Cooking');
  await expect(page.getByText('Order status updated')).toBeVisible();
  
  /* Checks changed order status of Table 8 in Order Summary */
  await page.goto('https://quickbites-website.vercel.app/?table=8');
  await page.getByRole('link', { name: '0', exact: true }).click();
  await expect(page.getByText('Cooking').nth(0)).toBeVisible();
});

// npx playwright test tests/TC08_order-status.spec.js --project="Microsoft Edge" --headed