import { test, expect } from '@playwright/test';

// Source order, which is also the order on narrow screens: the offer first, contact last.
test('sections appear in the agreed order', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main h2')).toHaveText([
    'How I can help',
    'What I bring',
    'Experience',
    'How I work with AI',
    'Get in touch',
  ]);
});
