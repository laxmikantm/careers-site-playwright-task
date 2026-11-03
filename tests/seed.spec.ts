import { test, expect } from '@playwright/test';
import { BenifexCareersPage } from './pages/CareersPage';
import { BenifexHomePage } from './pages/HomePage';

test.describe('Benifex careers', () => {
  test('visitors can read the first open role description', async ({ page }) => {
    const home = new BenifexHomePage(page);
    const careers = new BenifexCareersPage(page);
    await home.goto();
    await expect(home.careersNavigation).toBeVisible();
    await home.openRoles();
    await careers.dismissCareersCookieConsent();
    await expect(careers.careersPageHeading).toBeVisible();
    await careers.openJobOpenings();
    await expect(careers.openingsHeading).toBeVisible();

    const firstJobTitle = await careers.openFirstJob();
    await expect(careers.jobHeading(firstJobTitle)).toBeVisible();
    await expect(careers.roleOverview).toBeVisible();
    await expect(careers.responsibilities).toBeVisible();
  });
});
