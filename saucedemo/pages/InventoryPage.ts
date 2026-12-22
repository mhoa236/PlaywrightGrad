import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;

    // Locators
    readonly pageTitle: Locator;
    readonly menuButton: Locator;
    readonly logoutLink: Locator;
    readonly inventoryItems: Locator;
    readonly sortDropdown: Locator;
    readonly itemNames: Locator;
    readonly itemPrices: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;

        this.pageTitle = page.locator('.title');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.inventoryItems = page.locator('.inventory_item');
        this.sortDropdown = page.locator('.product_sort_container');
        this.itemNames = page.locator('.inventory_item_name');
        this.itemPrices = page.locator('.inventory_item_price');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    // Truy cập trang sản phẩm
    async goto() {
        await this.page.goto('https://www.saucedemo.com/inventory.html');
    }

    // Đăng xuất khỏi hệ thống
    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }

    // Sắp xếp sản phẩm theo option ('az', 'za', 'lohi', 'hilo')
    async sortProducts(option: 'az' | 'za' | 'lohi' | 'hilo') {
        await this.sortDropdown.selectOption(option);
    }

    // Nhấn vào tên sản phẩm đầu tiên để xem chi tiết
    async clickFirstItemName() {
        await this.itemNames.first().click();
    }
}