import { test, expect } from '../fixtures';
import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CUSTOMER, newUser } from '../data/testData';

test.describe('Authentication', () => {
  test('UI-AUTH-01: đăng nhập thành công', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(CUSTOMER.email, CUSTOMER.password);
    await expect(page).toHaveURL(/\/account/);
    await expect(
      page.getByRole('heading', { name: 'My account', exact: true })
    ).toBeVisible();
  });

  test('UI-AUTH-02: đăng nhập sai mật khẩu', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(`khong_ton_tai_${Date.now()}@example.com`, 'sai-mat-khau');
    await login.expectLoginError();
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('UI-AUTH-03: đăng ký tài khoản mới', async ({ page }) => {
    const u = newUser();
    await page.goto('/auth/register');
    await page.getByTestId('first-name').fill(u.firstName);
    await page.getByTestId('last-name').fill(u.lastName);
    await page.getByTestId('dob').fill(u.dob);
    await page.getByTestId('street').fill(u.street);
    await page.getByTestId('postal_code').fill(u.postal_code);
    await page.getByTestId('city').fill(u.city);
    await page.getByTestId('state').fill(u.state);
    await page.getByTestId('country').selectOption(u.country);
    await page.getByTestId('phone').fill(u.phone);
    await page.getByTestId('email').fill(u.email);
    await page.getByTestId('password').fill(u.password);
    await page.getByTestId('register-submit').click();
    await expect(page).toHaveURL(/\/auth\/register/);
  });

  test('UI-AUTH-04: đăng xuất', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(CUSTOMER.email, CUSTOMER.password);
    const navbarToggler = page.locator('.navbar-toggler');
    const navMenu = page.getByTestId('nav-menu');
    const signOut = page.getByTestId('nav-sign-out');
    // Mở navbar nếu đang ở giao diện responsive
    if (await navbarToggler.isVisible()) {
      await navbarToggler.click();
    }
    // Mở dropdown tài khoản
    await expect(navMenu).toBeVisible();
    await navMenu.click();
    // Đăng xuất
    await expect(signOut).toBeVisible();
    await signOut.click();
    // Xác nhận đăng xuất thành công
    await expect(page.getByTestId('nav-sign-in')).toBeVisible();
  });
});