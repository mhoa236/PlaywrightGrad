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

  async loginSuccessfully(email: string, password: string) {
    await expect(async () => {
      await this.goto();
      await this.page.getByTestId('email').fill(email);
      await this.page.getByTestId('password').fill(password);
      await expect(this.page.getByTestId('email')).toHaveValue(email);
      await expect(this.page.getByTestId('password')).toHaveValue(password);
      await this.page.getByTestId('login-submit').click();
      await expect(this.page).toHaveURL(/\/account/, { timeout: 10_000 });
    }).toPass({ timeout: 40_000 });
  }

  async expectLoginError() {
    await expect(this.page.getByTestId('login-error')).toBeVisible();
  }
}