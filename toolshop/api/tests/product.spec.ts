import { test, expect } from '../fixtures/api-fixtures';
import { NON_EXISTENT_ID } from '../data/test-data';

test.describe('Product API', () => {
  test('API_PRODUCT_01 - Lấy danh sách sản phẩm trang 1', async ({ products }) => {
    const res = await products.list({ page: 1 });

    expect(res.status()).toBe(200);
    expect(res.headers()['cache-control']).toContain('public');
    const body = await res.json();
    expect(body.current_page).toBe(1);
    for (const key of ['from', 'to', 'per_page', 'last_page', 'total']) {
      expect(body).toHaveProperty(key);
    }
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data.length).toBeLessThanOrEqual(body.per_page);
    for (const p of body.data) {
      for (const key of ['id', 'name', 'price', 'category', 'brand', 'product_image']) {
        expect(p).toHaveProperty(key);
      }
    }
  });

  test('API_PRODUCT_02 - Sắp xếp sản phẩm theo giá tăng dần', async ({ products }) => {
    const res = await products.list({ sort: 'price,asc', page: 1 });

    expect(res.status()).toBe(200);
    const prices: number[] = (await res.json()).data.map((p: { price: number | string }) => Number(p.price));
    expect(prices.length).toBeGreaterThan(1);
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('API_PRODUCT_03 - Lọc sản phẩm theo khoảng giá 10–30', async ({ products }) => {
    const res = await products.list({ between: 'price,10,30', page: 1 });

    expect(res.status()).toBe(200);
    const data = (await res.json()).data;
    for (const p of data) {
      expect(Number(p.price)).toBeGreaterThanOrEqual(10);
      expect(Number(p.price)).toBeLessThanOrEqual(30);
    }
  });

  test('API_PRODUCT_04 - Xem chi tiết sản phẩm với ID hợp lệ', async ({ products, sampleProduct }) => {
    const res = await products.getById(sampleProduct.id);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(sampleProduct.id);
    for (const key of ['name', 'description', 'price', 'in_stock', 'is_rental', 'co2_rating', 'category', 'brand', 'product_image']) {
      expect(body).toHaveProperty(key);
    }
    expect(typeof body.price).toBe('number');
    expect(typeof body.in_stock).toBe('boolean');
  });

  test('API_PRODUCT_05 - Xem chi tiết sản phẩm với ID không tồn tại', async ({ products }) => {
    const res = await products.getById(NON_EXISTENT_ID);

    expect(res.status()).toBe(404);
    const body = await res.json().catch(() => ({}));
    expect(body.id).toBeUndefined();
    expect(body.name).toBeUndefined();
    expect(body.price).toBeUndefined();
  });

  test('API_PRODUCT_06 - Tìm kiếm sản phẩm theo từ khóa có kết quả', async ({ products }) => {
    const res = await products.search('hammer', 1);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.total).toBeGreaterThanOrEqual(body.data.length);
    for (const p of body.data) {
      expect(String(p.name).toLowerCase()).toContain('hammer');
    }
  });

  test('API_PRODUCT_07 - Tìm kiếm sản phẩm với từ khóa không có kết quả', async ({ products }) => {
    const res = await products.search('zzzxxxqqq', 1);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data).toEqual([]);
    expect(body.total).toBe(0);
  });

  test('API_PRODUCT_08 - Admin tạo sản phẩm mới với dữ liệu hợp lệ', async ({ products, sampleProduct, adminToken }) => {
    const payload = {
      name: `Test Hammer ${Date.now()}`,
      description: 'Sản phẩm kiểm thử',
      price: 15.99,
      category_id: sampleProduct.category_id,
      brand_id: sampleProduct.brand_id,
      product_image_id: sampleProduct.product_image_id,
      is_location_offer: false,
      is_rental: false,
      co2_rating: 'A',
    };

    const res = await products.create(payload, adminToken);

    expect(res.status()).toBe(201);
    const body = await res.json();
    try {
      expect(body.id).toBeTruthy();
      expect(body.name).toBe(payload.name);
      expect(Number(body.price)).toBe(payload.price);
      for (const key of ['category', 'brand', 'product_image']) {
        expect(body).toHaveProperty(key);
      }

      const detail = await products.getById(body.id);
      expect(detail.status()).toBe(200);
      expect((await detail.json()).name).toBe(payload.name);
    } finally {
      // Dọn dẹp (best-effort, không kiểm tra kết quả)
      if (body?.id) await products.remove(body.id, adminToken);
    }
  });
});
