import { test, expect } from '../fixtures';
import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CUSTOMER } from '../data/testData';

async function addFirstProductAndOpenCart(page: Page) {
  const home = new HomePage(page);
  const cart = new CartPage(page);
  await home.goto();
  await home.openFirstInStockProduct();
  await cart.addCurrentProductToCart();
  await cart.goto();
  return cart;
}

async function completeCheckout(page: Page) {
  const cart = await addFirstProductAndOpenCart(page);
  const checkout = new CheckoutPage(page);

  await cart.proceed();
  await page.getByTestId('proceed-2').click();
  await checkout.fillBilling();
  await checkout.payByCreditCard();
}

async function loginAsCustomer(page: Page) {
  await new LoginPage(page).loginSuccessfully(CUSTOMER.email, CUSTOMER.password);
}

async function placeOrder(page: Page) {
  await loginAsCustomer(page);
  await completeCheckout(page);
}

test.describe('Checkout', () => {
  test('UI-CHK-01: thanh toán thẻ tín dụng thành công', async ({ page }) => {
    await placeOrder(page);
    await expect(page.getByTestId('payment-success-message')).toBeVisible();
  });

  test('UI-CHK-02: guest checkout bị chuyển sang đăng nhập', async ({ page }) => {
    const cart = await addFirstProductAndOpenCart(page);
    await cart.proceed();
    await expect(page.getByTestId('login-submit')).toBeVisible();
  });

  test('UI-CHK-03: xem danh sách hóa đơn', async ({ page }) => {
    await loginAsCustomer(page);

    const loaded = page.waitForResponse(
      r => r.url().includes('/invoices') && r.request().method() === 'GET' && r.ok()
    );
    await page.goto('/account/invoices');
    await loaded;

    await expect(page).toHaveURL(/\/account\/invoices/);
    await expect(page.locator('table')).toBeVisible();
    await expect.poll(() => page.locator('tbody tr').count()).toBeGreaterThan(0);
  });
});