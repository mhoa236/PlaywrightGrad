import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.getByTestId('nav-cart').click();
  }

  async addCurrentProductToCart() {
    const btn = this.page.getByTestId('add-to-cart');
    await expect(btn).toBeEnabled({ timeout: 15000 });
    await btn.click();
    await expect(this.page.getByTestId('nav-cart')).toContainText('1');
  }

  async increaseQuantity() {
    await this.page.getByTestId('increase-quantity').click();
  }

  async setQuantity(qty: number) {
    const input = this.page.getByTestId('product-quantity').first();
    await input.fill(String(qty));
    await input.press('Tab'); // kích hoạt sự kiện change
  }

  async removeFirstItem() {
    await this.page.locator('a.btn-danger').first().click();
  }

  async total(): Promise<number> {
    const text = await this.page.getByTestId('cart-total').textContent();
    return Number((text ?? '').replace(/[^0-9.]/g, ''));
  }

  async proceed() {
    await this.page.getByTestId('proceed-1').click();
  }
}