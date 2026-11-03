import type { Locator, Page } from '@playwright/test';

export class BenifexHomePage {
  readonly careersNavigation: Locator;
  private readonly homeCookieConsentButton: Locator;
  private readonly openRolesLabel: Locator;
  private readonly openRolesLink: Locator;

  constructor(private readonly page: Page) {
    this.careersNavigation = page
      .getByRole('navigation')
      .getByText('Careers', { exact: true });
    this.homeCookieConsentButton = page.getByRole('button', {
      name: /Accept only necessary/i,
    });
    this.openRolesLabel = page
      .getByRole('navigation')
      .getByText('Open Roles', { exact: true })
      .filter({ visible: true });
    this.openRolesLink = this.openRolesLabel
      .locator('xpath=ancestor::div[contains(@class, "sub-menu-item")][1]')
      .locator('xpath=..')
      .locator('a[href="https://careers.benifex.com/"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    if (await this.homeCookieConsentButton.isVisible()) {
      await this.homeCookieConsentButton.click();
    }
  }

  async openRoles(): Promise<void> {
    await this.careersNavigation.hover();
    await this.openRolesLabel.waitFor({ state: 'visible' });

    const careersUrl = await this.openRolesLink.getAttribute('href');
    if (!careersUrl) {
      throw new Error('The Open Roles menu item does not have a destination.');
    }

    await this.page.goto(careersUrl, { waitUntil: 'domcontentloaded' });
  }
}
