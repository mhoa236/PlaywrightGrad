import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/auth/login', { waitUntil: 'domcontentloaded' });
    await expect(this.page.getByTestId('email')).toBeVisible({ timeout: 15000 });
  }

  async login(email: string, password: string) {
    await this.page.getByTestId('email').fill(email);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-submit').click();
  }

  async expectLoginError() {
    await expect(this.page.getByTestId('login-error')).toBeVisible();
  }
}