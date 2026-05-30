import { BasePage } from './BasePage.js';

export class AlertsFrameWindowsPage extends BasePage {
  constructor(page) {
    super(page);
    this.browserWindowsLink = page.locator('.element-list span.text', { hasText: 'Browser Windows' });
  }

  async gotoAlertsFrameWindows() {
    await this.goto('/alertsWindows');
    await this.browserWindowsLink.waitFor();
  }
}
