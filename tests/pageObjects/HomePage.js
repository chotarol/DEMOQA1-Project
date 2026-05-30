import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.root = page.locator('#root');
  }

  async gotoHome() {
    await this.goto('/');
    await this.root.waitFor();
  }
}
