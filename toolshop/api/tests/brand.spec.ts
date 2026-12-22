import { test, expect } from '../fixtures/api-fixtures';

test.describe('Brand API', () => {
  test('API_BRAND_01 - Lấy danh sách tất cả thương hiệu', async ({ brands }) => {
    const res = await brands.list();

    expect(res.status()).toBe(200);
    expect(res.headers()['cache-control']).toContain('public');
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    for (const b of body) {
      for (const key of ['id', 'name', 'slug']) {
        expect(b).toHaveProperty(key);
      }
    }
  });
});
