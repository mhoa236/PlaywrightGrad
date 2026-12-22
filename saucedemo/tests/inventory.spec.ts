import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Product Inventory Module - SauceDemo (POM)', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        
        // Đăng nhập trước mỗi test case của inventory
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('TC_INV_01: Hiển thị đầy đủ danh sách sản phẩm', async ({ page }) => {
        await expect(inventoryPage.inventoryItems).toHaveCount(6);
    });

    test('TC_INV_02: Kiểm tra thông tin từng sản phẩm', async ({ page }) => {
        const firstItem = inventoryPage.inventoryItems.first();
        await expect(firstItem.locator('.inventory_item_name')).toBeVisible();
        await expect(firstItem.locator('.inventory_item_desc')).toBeVisible();
        await expect(firstItem.locator('.inventory_item_price')).toBeVisible();
        await expect(firstItem.locator('button:text("Add to cart")')).toBeVisible();
    });

    test('TC_INV_03: Sắp xếp theo Name (A to Z)', async ({ page }) => {
        await inventoryPage.sortProducts('az');
        const names = await inventoryPage.itemNames.allTextContents();
        const sortedNamesAZ = [...names].sort();
        expect(names).toEqual(sortedNamesAZ);
    });

    test('TC_INV_04: Sắp xếp theo Name (Z to A)', async ({ page }) => {
        await inventoryPage.sortProducts('za');
        const names = await inventoryPage.itemNames.allTextContents();
        const sortedNamesZA = [...names].sort().reverse();
        expect(names).toEqual(sortedNamesZA);
    });

    test('TC_INV_05: Sắp xếp theo Price (low to high)', async ({ page }) => {
        await inventoryPage.sortProducts('lohi');
        const pricesStr = await inventoryPage.itemPrices.allTextContents();
        const prices = pricesStr.map(p => parseFloat(p.replace('$', '')));
        const sortedPricesLowHigh = [...prices].sort((a, b) => a - b);
        expect(prices).toEqual(sortedPricesLowHigh);
    });

    test('TC_INV_06: Sắp xếp theo Price (high to low)', async ({ page }) => {
        await inventoryPage.sortProducts('hilo');
        const pricesStr = await inventoryPage.itemPrices.allTextContents();
        const prices = pricesStr.map(p => parseFloat(p.replace('$', '')));
        const sortedPricesHighLow = [...prices].sort((a, b) => b - a);
        expect(prices).toEqual(sortedPricesHighLow);
    });

    test('TC_INV_07: Xem chi tiết sản phẩm', async ({ page }) => {
        const expectedName = await inventoryPage.itemNames.first().textContent();
        await inventoryPage.clickFirstItemName();

        await expect(page).toHaveURL(/.*inventory-item.html\?id=.*/);
        await expect(page.locator('.inventory_details_name')).toHaveText(expectedName!);
    });

    test('TC_INV_08: Quay lại danh sách từ trang chi tiết', async ({ page }) => {
        await inventoryPage.clickFirstItemName();
        await expect(page).toHaveURL(/.*inventory-item.html\?id=.*/);

        await page.click('#back-to-products');
        await expect(page).toHaveURL(/.*inventory.html/);
        await expect(inventoryPage.pageTitle).toHaveText('Products');
    });
});