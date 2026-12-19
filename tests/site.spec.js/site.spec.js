const { test, expect } = require('@playwright/test');

test('сайт открывается и имеет правильный заголовок', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Диванный зал|кинопоиск/i);
});

test('на странице есть основное содержимое', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('body')).toBeVisible();
  await expect(page.locator('body')).not.toBeEmpty();
});
