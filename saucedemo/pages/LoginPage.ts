import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    // Locators
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly errorCloseButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorCloseButton = page.locator('.error-button');
    }

    // Truy cập trang đăng nhập
    async goto() {
        await this.page.goto('https://www.saucedemo.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
        });
    }

    // Nhập thông tin và đăng nhập
    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // Đóng thông báo lỗi
    async closeErrorMessage() {
        await this.errorCloseButton.click();
    }

    // Kiểm tra các ô input có trống hay không (TC_AUTH_09)
    async expectInputsToBeEmpty() {
        await expect(this.usernameInput).toHaveValue('');
        await expect(this.passwordInput).toHaveValue('');
    }
}