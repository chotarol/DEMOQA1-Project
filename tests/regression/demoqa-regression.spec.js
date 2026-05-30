import { test, expect } from '@playwright/test';
import { AlertsFrameWindowsPage } from '../pageObjects/AlertsFrameWindowsPage.js';
import { FormsPage } from '../pageObjects/FormsPage.js';
import { testData } from '../data/testData.js';

test.describe('DemoQA regression suite', () => {
  test('@regression Alerts, Frame & Windows page should be reachable', async ({ page }) => {
    const alertsPage = new AlertsFrameWindowsPage(page);
    await alertsPage.gotoAlertsFrameWindows();
    await expect(alertsPage.browserWindowsLink).toBeVisible();
  });

  test('@regression Text Box form regression should still submit contact data', async ({ page }) => {
    const forms = new FormsPage(page);

    await forms.gotoTextBox();
    await forms.fillTextBox(testData.contact);

    await expect(forms.outputName).toContainText(testData.contact.fullName);
    await expect(forms.outputEmail).toContainText(testData.contact.email);
  });
});
