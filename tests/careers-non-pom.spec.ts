import { test, expect } from '@playwright/test';

test('visitors can read the first open role description without page objects', async ({ page }) => {
  await page.goto('/');

  const homeCookieConsentButton = page.getByRole('button', {
    name: /Accept only necessary/i,
  });
  if (await homeCookieConsentButton.isVisible()) {
    await homeCookieConsentButton.click();
  }

  const careersNavigation = page
    .getByRole('navigation')
    .getByText('Careers', { exact: true });
  await expect(careersNavigation).toBeVisible();
  await careersNavigation.hover();

  const openRolesLabel = page
    .getByRole('navigation')
    .getByText('Open Roles', { exact: true })
    .filter({ visible: true });
  await openRolesLabel.waitFor({ state: 'visible' });

  const openRolesLink = openRolesLabel
    .locator('xpath=ancestor::div[contains(@class, "sub-menu-item")][1]')
    .locator('xpath=..')
    .locator('a[href="https://careers.benifex.com/"]');
  const careersUrl = await openRolesLink.getAttribute('href');
  if (!careersUrl) {
    throw new Error('The Open Roles menu item does not have a destination.');
  }
  await page.goto(careersUrl, { waitUntil: 'domcontentloaded' });

  const careersCookieConsentButton = page.getByRole('button', {
    name: /Decline all non-necessary cookies/i,
  });
  if (await careersCookieConsentButton.isVisible()) {
    await careersCookieConsentButton.click();
  }

  const careersPageHeading = page.getByRole('heading', { name: 'Careers at Benifex' });
  const jobOpeningsLink = page.getByRole('link', { name: 'Job openings' });
  const openingsHeading = page.getByRole('heading', { name: /All Job Openings/ });
  await expect(careersPageHeading).toBeVisible();
  await jobOpeningsLink.click();
  await expect(openingsHeading).toBeVisible();

  const firstJobLink = page.locator('a[href*="/jobs/"]:visible').first();
  const roleOverview = page.getByText('Role Overview', { exact: false }).first();
  const responsibilities = page.getByText(/^Responsibilities\b/).first();
  await firstJobLink.waitFor({ state: 'visible' });
  const firstJobTitle = (await firstJobLink.innerText()).trim();
  await firstJobLink.click();

  const jobHeading = page.getByRole('heading', { name: firstJobTitle, exact: true }).first();
  await expect(jobHeading).toBeVisible();
  await expect(roleOverview).toBeVisible();
  await expect(responsibilities).toBeVisible();
});
