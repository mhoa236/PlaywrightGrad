import { test, expect, Page } from '@playwright/test';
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

async function placeOrder(page: Page) {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(CUSTOMER.email, CUSTOMER.password);
  await expect(page).toHaveURL(/\/account/); // chờ đăng nhập xong
  const cart = await addFirstProductAndOpenCart(page);
  const checkout = new CheckoutPage(page);
  await cart.proceed();
  await page.getByTestId('proceed-2').click();
  await checkout.fillBilling();
  await checkout.payByCreditCard();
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

  test('UI-CHK-03: đơn mới xuất hiện trong Invoices', async ({ page }) => {
    await page.goto('/auth/login');
    await new LoginPage(page).login(CUSTOMER.email, CUSTOMER.password);
    await page.goto('/account/invoices');
    await page.waitForLoadState('networkidle');
    const before = await page.locator('tbody tr').count();

    await placeOrder(page);
    await expect(page.getByTestId('payment-success-message')).toBeVisible();

    await page.goto('/account/invoices');
    await expect.poll(() => page.locator('tbody tr').count()).toBeGreaterThan(before);
  });
});