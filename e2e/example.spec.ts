import { test, expect } from '@playwright/test';

test('app loads and shows the correct title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/weather dashboard/iu);
});
