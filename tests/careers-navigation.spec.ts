import { test, expect } from '@playwright/test';
import { BenifexCareersPage } from './pages/CareersPage';
import { BenifexHomePage } from './pages/HomePage';

test('visitors can navigate from the Benifex homepage to Careers Open Roles', async ({ page }) => {
  const home = new BenifexHomePage(page);

  await home.goto();
  await expect(home.careersNavigation).toBeVisible();

  const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
  await home.openRoles();

  const careersPage = (await popupPromise) ?? page;
  const careers = new BenifexCareersPage(careersPage);
  await careers.dismissCareersCookieConsent();
  await expect(careers.careersPageHeading).toBeVisible();
});
