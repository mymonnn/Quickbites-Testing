import { test, expect } from '@playwright/test';

const inputs = [-1, 0, 999999, "a", "bb", "ccc"];

test('test', async ({ page }) => {
  for (const input of inputs) {
    await page.goto(`https://quickbites-website.vercel.app/?table=${input}`);
    await expect(page.getByText('The table is currently')).toBeVisible();
  }
});

// npx playwright test tests/TC03_invalid-table.spec.js --project="Microsoft Edge" --headed