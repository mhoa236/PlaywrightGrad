import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart Management Module - SauceDemo (POM)', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('TC_CART_01: Thêm một sản phẩm vào giỏ', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await expect(page.locator('#remove-sauce-labs-backpack')).toHaveText('Remove');
        await expect(cartPage.cartBadge).toHaveText('1');
    });

    test('TC_CART_02: Thêm nhiều sản phẩm vào giỏ', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('#add-to-cart-sauce-labs-bike-light');
        await page.click('#add-to-cart-sauce-labs-bolt-t-shirt');
        
        await expect(cartPage.cartBadge).toHaveText('3');
    });

    test('TC_CART_03: Xóa sản phẩm ngay tại trang danh sách', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await expect(cartPage.cartBadge).toHaveText('1');

        await page.click('#remove-sauce-labs-backpack');
        await expect(page.locator('#add-to-cart-sauce-labs-backpack')).toHaveText('Add to cart');
        await expect(cartPage.cartBadge).not.toBeVisible();
    });

    test('TC_CART_04: Xem chi tiết giỏ hàng', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('#add-to-cart-sauce-labs-bike-light');
        
        await page.click('.shopping_cart_link');
        await expect(page).toHaveURL(/.*cart.html/);
        await expect(cartPage.cartItems).toHaveCount(2);
    });

    test('TC_CART_05: Xóa sản phẩm trong trang giỏ hàng', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('#add-to-cart-sauce-labs-bike-light');
        
        await page.click('.shopping_cart_link');
        await expect(cartPage.cartItems).toHaveCount(2);

        await cartPage.removeFirstItem();
        await expect(cartPage.cartItems).toHaveCount(1);
        await expect(cartPage.cartBadge).toHaveText('1');
    });

    test('TC_CART_06: Mở giỏ hàng khi chưa có sản phẩm', async ({ page }) => {
        await page.click('.shopping_cart_link');
        await expect(page).toHaveURL(/.*cart.html/);
        await expect(cartPage.cartItems).toHaveCount(0);
        await expect(cartPage.cartBadge).not.toBeVisible();
    });

    test('TC_CART_07: Tiếp tục mua sắm từ trang giỏ hàng', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        
        await cartPage.continueShopping();
        await expect(page).toHaveURL(/.*inventory.html/);
        await expect(cartPage.cartBadge).toHaveText('1');
        await expect(page.locator('#remove-sauce-labs-backpack')).toHaveText('Remove');
    });

    test('TC_CART_08: Giữ trạng thái giỏ khi chuyển trang qua lại', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        
        // Mở chi tiết sản phẩm khác rồi quay lại
        await inventoryPage.clickFirstItemName();
        await page.goBack();

        await expect(cartPage.cartBadge).toHaveText('1');
        await expect(page.locator('#remove-sauce-labs-backpack')).toHaveText('Remove');
    });
});