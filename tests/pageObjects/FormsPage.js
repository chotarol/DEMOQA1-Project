import { BasePage } from './BasePage.js';

export class FormsPage extends BasePage {
  constructor(page) {
    super(page);
    this.fullName = page.locator('#userName');
    this.email = page.locator('#userEmail');
    this.currentAddress = page.locator('#currentAddress');
    this.permanentAddress = page.locator('#permanentAddress');
    this.submitButton = page.locator('#submit');
    this.outputName = page.locator('#output #name');
    this.outputEmail = page.locator('#output #email');
    this.outputCurrentAddress = page.locator('#output #currentAddress');
    this.outputPermanentAddress = page.locator('#output #permanentAddress');
  }

  async gotoTextBox() {
    await this.goto('/text-box');
    await this.fullName.waitFor();
  }

  async fillTextBox(contact) {
    await this.fullName.fill(contact.fullName);
    await this.email.fill(contact.email);
    await this.currentAddress.fill(contact.currentAddress);
    await this.permanentAddress.fill(contact.permanentAddress);
    await this.submitButton.click();
  }
}
