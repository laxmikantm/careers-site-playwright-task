import { test, expect } from '@playwright/test';

test('the careers page lists multiple open vacancies', async ({ page }) => {
  await page.goto('https://careers.benifex.com/', { waitUntil: 'domcontentloaded' });

  const cookieConsentButton = page.getByRole('button', {
    name: /Decline all non-necessary cookies/i,
  });
  if (await cookieConsentButton.isVisible()) {
    await cookieConsentButton.click();
  }

  await expect(page.getByRole('heading', { name: /All Job Openings/ })).toBeVisible();
  const jobLinks = page.locator('a[href*="/jobs/"]');
  await expect.poll(() => jobLinks.count()).toBeGreaterThan(1);
});
