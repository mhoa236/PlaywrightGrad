import { test, expect } from '../fixtures/api-fixtures';

test.describe('Category API', () => {
  test('API_CATEGORY_01 - Lấy danh sách tất cả danh mục', async ({ categories }) => {
    const res = await categories.list();

    expect(res.status()).toBe(200);
    expect(res.headers()['cache-control']).toContain('public');
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    for (const c of body) {
      for (const key of ['id', 'name', 'slug', 'parent_id']) {
        expect(c).toHaveProperty(key);
      }
    }
  });

  test('API_CATEGORY_02 - Tìm kiếm danh mục theo từ khóa', async ({ categories }) => {
    const res = await categories.search('hand');

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body.some((c: { name: string }) => c.name.toLowerCase().includes('hand'))).toBe(true);
    for (const c of body) {
      for (const key of ['id', 'name', 'slug', 'parent_id']) {
        expect(c).toHaveProperty(key);
      }
    }
  });
});
