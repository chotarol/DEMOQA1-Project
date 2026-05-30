import { test, expect } from '@playwright/test';
import { FormsPage } from '../pageObjects/FormsPage.js';
import { HomePage } from '../pageObjects/HomePage.js';
import { testData } from '../data/testData.js';

test.describe('DemoQA UI tests', () => {
  test('@ui @regression Text Box form should submit user information', async ({ page }) => {
    const forms = new FormsPage(page);

    await forms.gotoTextBox();
    await forms.fillTextBox(testData.contact);

    await expect(forms.outputName).toContainText(testData.contact.fullName);
    await expect(forms.outputEmail).toContainText(testData.contact.email);
  });

  test('@ui @smoke Home page should load the DemoQA root app', async ({ page }) => {
    const home = new HomePage(page);

    await home.gotoHome();
    await expect(page).toHaveTitle(/demosite/i);
    await expect(home.root).toBeVisible();
  });
});
