import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Authentication Module - SauceDemo (POM)', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        await loginPage.goto();
    });

    test('TC_AUTH_01: Đăng nhập thành công với tài khoản hợp lệ', async ({ page }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);
        await expect(inventoryPage.pageTitle).toHaveText('Products');
    });

    test('TC_AUTH_02: Đăng nhập khi để trống Username', async ({ page }) => {
        await loginPage.login('', 'secret_sauce');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Epic sadface: Username is required');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('TC_AUTH_03: Đăng nhập khi để trống Password', async ({ page }) => {
        await loginPage.login('standard_user', '');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Epic sadface: Password is required');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('TC_AUTH_04: Đăng nhập với mật khẩu sai', async ({ page }) => {
        await loginPage.login('standard_user', 'wrong_pass');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
    });

    test('TC_AUTH_05: Đăng nhập với Username không tồn tại', async ({ page }) => {
        await loginPage.login('invalid_user', 'secret_sauce');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Username and password do not match any user in this service');
    });

    test('TC_AUTH_06: Đăng nhập với tài khoản bị khóa', async ({ page }) => {
        await loginPage.login('locked_out_user', 'secret_sauce');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('TC_AUTH_07: Đóng thông báo lỗi đăng nhập', async ({ page }) => {
        await loginPage.login('standard_user', 'wrong_pass');
        await expect(loginPage.errorMessage).toBeVisible();

        await loginPage.closeErrorMessage();
        await expect(loginPage.errorMessage).not.toBeVisible();
    });

    test('TC_AUTH_08: Truy cập trực tiếp trang sản phẩm khi chưa đăng nhập', async ({ page }) => {
        await inventoryPage.goto();
        await expect(loginPage.errorMessage).toContainText('Epic sadface: You can only access \'/inventory.html\' when you are logged in.');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('TC_AUTH_09: Đăng xuất khỏi hệ thống', async ({ page }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);

        await inventoryPage.logout();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
        await loginPage.expectInputsToBeEmpty();
    });

    test('TC_AUTH_10: Kiểm tra phiên làm việc sau khi đăng xuất', async ({ page }) => {
        // Thực hiện đăng nhập rồi đăng xuất
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.logout();
        await expect(page).toHaveURL('https://www.saucedemo.com/');

        // Cố tình truy cập lại trang inventory
        await inventoryPage.goto();
        await expect(loginPage.errorMessage).toContainText('Epic sadface: You can only access \'/inventory.html\' when you are logged in.');
    });

    test('TC_AUTH_11: Đăng nhập với tài khoản có hiệu năng chậm', async ({ page }) => {
        await loginPage.login('performance_glitch_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/, { timeout: 10000 });
        await expect(inventoryPage.pageTitle).toHaveText('Products');
    });
});