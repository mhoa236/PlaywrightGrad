import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly cards: Locator;

  constructor(private page: Page) {
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.cards = page.locator('a.card');
  }

  async goto() {
  this.page.on('requestfailed', r =>
    console.log('REQUEST FAILED:', r.url(), r.failure()?.errorText));
  this.page.on('response', r => {
  if (r.status() >= 400 && !r.url().endsWith('/users/me')) {
    console.log('HTTP', r.status(), r.url());
  }
});
  this.page.on('pageerror', e => console.log('PAGE ERROR:', e.message));

  await expect(async () => {
    await this.page.goto('/');
    await expect(this.cards.first()).toBeVisible({ timeout: 8_000 });
  }).toPass({ timeout: 45_000 });
}

  async search(keyword: string) {
    await this.page.getByTestId('search-query').fill(keyword);
    await this.page.getByTestId('search-submit').click();
  }

  async filterCategory(name: string) {
    await this.page.getByLabel(name, { exact: true }).check();
  }

  async sortBy(label: string) {
    await this.page.getByTestId('sort').selectOption({ label });
  }

  async openFirstInStockProduct() {
    const card = this.cards.filter({ hasNotText: /out of stock/i }).first();
    const name = (await card.getByTestId('product-name').textContent())!.trim();
    const price = Number(
      (await card.getByTestId('product-price').textContent())!.replace(/[^0-9.]/g, '')
    );
    await card.click();
    await this.page.waitForURL(/\/product\//);
    return { name, price };
  }

  async prices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map(t => Number(t.replace(/[^0-9.]/g, '')));
  }
}