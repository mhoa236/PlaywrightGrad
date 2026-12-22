import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Process Module - SauceDemo (POM)', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('TC_CO_01: Chuyển từ giỏ hàng sang bước nhập thông tin', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await expect(page).toHaveURL(/.*checkout-step-one.html/);
        await expect(checkoutPage.firstNameInput).toBeVisible();
        await expect(checkoutPage.lastNameInput).toBeVisible();
        await expect(checkoutPage.postalCodeInput).toBeVisible();
    });

    test('TC_CO_02: Bỏ trống toàn bộ thông tin giao hàng', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.continueButton.click();
        await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
        await expect(page).toHaveURL(/.*checkout-step-one.html/);
    });

    test('TC_CO_03: Thiếu First Name', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.lastNameInput.fill('Nguyen');
        await checkoutPage.postalCodeInput.fill('100000');
        await checkoutPage.continueButton.click();

        await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
    });

    test('TC_CO_04: Thiếu Last Name', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.firstNameInput.fill('An');
        await checkoutPage.postalCodeInput.fill('100000');
        await checkoutPage.continueButton.click();

        await expect(checkoutPage.errorMessage).toContainText('Error: Last Name is required');
    });

    test('TC_CO_05: Thiếu Zip/Postal Code', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.firstNameInput.fill('An');
        await checkoutPage.lastNameInput.fill('Nguyen');
        await checkoutPage.continueButton.click();

        await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required');
    });

    test('TC_CO_06: Hủy thanh toán ở bước 1', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.cancelButton.click();
        await expect(page).toHaveURL(/.*cart.html/);
        await expect(cartPage.cartItems).toHaveCount(1);
    });

    test('TC_CO_07: Nhập đủ thông tin hợp lệ sang bước 2', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.fillInformation('An', 'Nguyen', '100000');
        await expect(page).toHaveURL(/.*checkout-step-two.html/);
    });

    test('TC_CO_08: Kiểm tra tính đúng đắn của tổng tiền', async ({ page }) => {
        // Thêm Backpack ($29.99) và Bike Light ($9.99) -> Tổng item = $39.98
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('#add-to-cart-sauce-labs-bike-light');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.fillInformation('An', 'Nguyen', '100000');
        await expect(page).toHaveURL(/.*checkout-step-two.html/);

        await expect(checkoutPage.subtotalLabel).toContainText('Item total: $39.98');
        await expect(checkoutPage.taxLabel).toContainText('Tax: $3.20');
        await expect(checkoutPage.totalLabel).toContainText('Total: $43.18');
    });

    test('TC_CO_09: Hoàn tất đơn hàng', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.fillInformation('An', 'Nguyen', '100000');
        await checkoutPage.finishButton.click();

        await expect(page).toHaveURL(/.*checkout-complete.html/);
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });

    test('TC_CO_10: Giỏ hàng được làm trống sau khi đặt hàng', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.fillInformation('An', 'Nguyen', '100000');
        await checkoutPage.finishButton.click();
        await checkoutPage.backHomeButton.click();

        await expect(page).toHaveURL(/.*inventory.html/);
        await expect(cartPage.cartBadge).not.toBeVisible();
    });

    test('TC_CO_11: Hủy thanh toán ở bước 2', async ({ page }) => {
        await page.click('#add-to-cart-sauce-labs-backpack');
        await page.click('.shopping_cart_link');
        await cartPage.proceedToCheckout();

        await checkoutPage.fillInformation('An', 'Nguyen', '100000');
        await expect(page).toHaveURL(/.*checkout-step-two.html/);

        await checkoutPage.cancelButton.click();
        await expect(page).toHaveURL(/.*inventory.html/);
    });
});