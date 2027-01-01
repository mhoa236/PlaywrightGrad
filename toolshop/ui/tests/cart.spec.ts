import { test, expect } from '../fixtures';
import type { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart', () => {
  let cart: CartPage;

  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    cart = new CartPage(page);
    await home.goto();
    await home.openFirstInStockProduct();
    await cart.addCurrentProductToCart();
  });

  test('UI-CART-01: thêm sản phẩm vào giỏ', async ({ page }) => {
    await expect(page.getByTestId('cart-quantity')).toHaveText('1');
  });

  test('UI-CART-02: tăng số lượng cập nhật tổng tiền', async () => {
    await cart.goto();
    const before = await cart.total();
    await cart.setQuantity(2);
    await expect.poll(() => cart.total()).toBeCloseTo(before * 2, 1);
  });

  test('UI-CART-03: xóa sản phẩm khỏi giỏ', async ({ page }) => {
    await cart.goto();
    await cart.removeFirstItem();
    await expect(page.getByText('The cart is empty')).toBeVisible();
  });
});