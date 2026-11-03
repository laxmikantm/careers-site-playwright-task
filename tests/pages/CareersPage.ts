import type { Locator, Page } from '@playwright/test';

export class BenifexCareersPage {
  readonly careersPageHeading: Locator;
  readonly careersCookieConsentButton: Locator;
  readonly jobOpeningsLink: Locator;
  readonly openingsHeading: Locator;
  readonly roleOverview: Locator;
  readonly responsibilities: Locator;
  private readonly jobLinks: Locator;

  constructor(private readonly page: Page) {
    this.careersPageHeading = page.getByRole('heading', {
      name: 'Careers at Benifex',
    });
    this.careersCookieConsentButton = page.getByRole('button', {
      name: /Decline all non-necessary cookies/i,
    });
    this.jobOpeningsLink = page.getByRole('link', { name: 'Job openings' });
    this.openingsHeading = page.getByRole('heading', {
      name: /All Job Openings/,
    });
    this.jobLinks = page.locator('a[href*="/jobs/"]');
    this.roleOverview = page.getByText('Role Overview', { exact: false }).first();
    this.responsibilities = page.getByText(/^Responsibilities\b/).first();
  }

  async dismissCareersCookieConsent(): Promise<void> {
    if (await this.careersCookieConsentButton.isVisible()) {
      await this.careersCookieConsentButton.click();
    }
  }

  async openJobOpenings(): Promise<void> {
    await this.jobOpeningsLink.click();
  }

  async openFirstJob(): Promise<string> {
    const firstJob = this.jobLinks.first();
    await firstJob.waitFor({ state: 'visible' });
    const title = (await firstJob.innerText()).trim();
    await firstJob.click();
    return title;
  }

  jobHeading(title: string): Locator {
    return this.page.getByRole('heading', { name: title, exact: true }).first();
  }
}
