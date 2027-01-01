import { test, expect } from '../fixtures';
import type { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Product', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
  });

  test('UI-PRD-01: tìm kiếm theo từ khóa', async ({ page }) => {
    await home.search('hammer');
    await expect(page.getByTestId('search_completed')).toBeVisible();
    const names = await home.productNames.allTextContents();
    expect(names.length).toBeGreaterThan(0);
    names.forEach(n => expect(n.toLowerCase()).toContain('hammer'));
  });

  test('UI-PRD-02: lọc theo category', async () => {
    const before = await home.productNames.count();
    await home.filterCategory('Hammer');
    await expect.poll(() => home.productNames.count()).toBeLessThan(before);
    expect(await home.productNames.count()).toBeGreaterThan(0);
  });

  test('UI-PRD-03: sắp xếp giá tăng dần', async () => {
    await home.sortBy('Price (Low - High)');
    await expect.poll(async () => {
      const p = await home.prices();
      return p.length > 1 && p.every((v, i) => i === 0 || v >= p[i - 1]);
    }).toBe(true);
  });

  test('UI-PRD-04: xem chi tiết sản phẩm', async ({ page }) => {
    const { name, price } = await home.openFirstInStockProduct();
    await expect(page).toHaveURL(/\/product\//);
    await expect(page.getByTestId('product-name')).toHaveText(name);
    await expect.poll(async () =>
      Number((await page.getByTestId('unit-price').textContent())!.replace(/[^0-9.]/g, ''))
    ).toBe(price);
  });
});