import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should protect the home page when unauthenticated', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'E-learning platform' })).not.toBeVisible();
  });
});
