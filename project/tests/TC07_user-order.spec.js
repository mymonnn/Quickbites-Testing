import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  /* Precondition: Open Table 5 in Quickbites Dashboard */
  await page.goto('https://quickbites-dashboard.vercel.app');
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.DUMMY_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.DUMMY_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByRole('button', { name: 'Open', exact: true }).nth(4).click();
  await expect(page.getByText("Table 5 is now open.")).toBeVisible();
  
  /* User orders food */
  await page.goto("https://quickbites-website.vercel.app/?table=5");

  await page.getByRole('link', { name: 'Beef Steak with Peppercorn' }).click();         
  await page.getByRole('button', { name: '฿ 259 ADD TO CART' }).click();                
  await page.getByRole('link', { name: 'Chicken Lettuce Wraps Chicken' }).click();      
  await page.getByRole('button', { name: '฿ 149 ADD TO CART' }).click();                
  await page.getByRole('link', { name: 'Fresh Coconut Water Fresh' }).click();          
  await page.getByRole('button', { name: '฿ 79 ADD TO CART' }).click();                 
  await page.getByRole('link', { name: 'Banoffee Pie Banoffee Pie 15' }).click();       
  await page.getByRole('button', { name: '฿ 149 ADD TO CART' }).click();                
  await page.getByRole('link', { name: 'Chicken Satay with Peanut' }).click();          
  await page.getByRole('button', { name: '฿ 159 ADD TO CART' }).click();                

  await page.getByRole('button', { name: '5 In cart ฿' }).click();                      
  await page.getByRole('link', { name: 'CHECKOUT' }).click();
  
  await expect(page.getByRole('heading', { name: 'Order Summary' })).toBeVisible();
  await expect(page.getByText('Beef Steak with Peppercorn Sauce (x1)OrderingAdditional : No Req฿')).toBeVisible();
  await expect(page.getByText('Chicken Lettuce Wraps (x1)OrderingAdditional : No Req฿')).toBeVisible();
  await expect(page.getByText('Fresh Coconut Water (x1)OrderingAdditional : No Req฿')).toBeVisible();
  await expect(page.getByText('Banoffee Pie (x1)OrderingAdditional : No Req฿')).toBeVisible();
  await expect(page.getByText('Chicken Satay with Peanut Sauce (x1)OrderingAdditional : No Req฿')).toBeVisible();
  
  /* Checks food order of Table 5 in Dashboard */
  await page.goto('https://quickbites-dashboard.vercel.app');
  await page.getByRole('complementary').getByRole('link', { name: 'Order' }).click();
  await page.getByText('XAvailableOpenClose5').click();
  await expect(page.getByText('Table 5Total Price : 795 ฿')).toBeVisible();
});

// npx playwright test tests/TC07_user-order.spec.js --project="Microsoft Edge" --headed