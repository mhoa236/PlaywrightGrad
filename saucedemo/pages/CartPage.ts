import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;

    // Locators
    readonly cartItems: Locator;
    readonly cartBadge: Locator;
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartItems = page.locator('.cart_item');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.continueShoppingButton = page.locator('#continue-shopping');
        this.checkoutButton = page.locator('#checkout');
    }

    // Truy cập trực tiếp trang giỏ hàng
    async goto() {
        await this.page.goto('https://www.saucedemo.com/cart.html');
    }

    // Xóa sản phẩm đầu tiên trong giỏ hàng
    async removeFirstItem() {
        await this.page.locator('.cart_item').first().locator('button:text("Remove")').click();
    }

    // Nhấn nút Tiếp tục mua sắm
    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    // Nhấn nút Checkout để sang bước thanh toán
    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}