import { test, expect } from '../fixtures/api-fixtures';
import { NON_EXISTENT_ID } from '../data/test-data';

test.describe('Cart API', () => {
  test('API_CART_01 - Tạo giỏ hàng mới', async ({ carts }) => {
    const res = await carts.create();

    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(typeof body.id).toBe('string');
    expect(body.id).not.toBe('');
  });

  test('API_CART_02 - Thêm sản phẩm vào giỏ hàng với dữ liệu hợp lệ', async ({ carts, sampleProduct }) => {
    const created = await carts.create();
    expect(created.status()).toBe(201);
    const cartId = (await created.json()).id as string;

    const res = await carts.addItem(cartId, sampleProduct.id, 3);

    expect(res.status()).toBe(200);
    expect((await res.json()).result).toBe('item added or updated');
  });

  test('API_CART_03 - Thêm sản phẩm không tồn tại vào giỏ hàng', async ({ carts }) => {
    const created = await carts.create();
    expect(created.status()).toBe(201);
    const cartId = (await created.json()).id as string;

    const res = await carts.addItem(cartId, NON_EXISTENT_ID, 1);

    // Dự kiến 404 hoặc 422 - ghi nhận mã thực tế, nhưng không được là 2xx
    expect(res.status()).toBeGreaterThanOrEqual(400);
    expect(res.status()).toBeLessThan(500);

    const cart = await carts.get(cartId);
    expect(cart.status()).toBe(200);
    expect((await cart.json()).cart_items).toHaveLength(0);
  });

  test('API_CART_04 - Xem giỏ hàng sau khi đã thêm sản phẩm', async ({ carts, sampleProduct }) => {
    const cartId = await carts.createWithItem(sampleProduct.id, 3);

    const res = await carts.get(cartId);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(cartId);
    expect(body.cart_items).toHaveLength(1);
    expect(body.cart_items[0].product_id).toBe(sampleProduct.id);
    expect(body.cart_items[0].quantity).toBe(3);
    expect(body.cart_items[0].product).toHaveProperty('name');
    expect(body.cart_items[0].product).toHaveProperty('price');
  });

  test('API_CART_05 - Xem giỏ hàng với ID không tồn tại', async ({ carts }) => {
    const res = await carts.get(NON_EXISTENT_ID);

    expect(res.status()).toBe(404);
    const body = await res.json().catch(() => ({}));
    expect(body.cart_items).toBeUndefined();
  });

  test('API_CART_06 - Cập nhật số lượng sản phẩm trong giỏ hàng', async ({ carts, sampleProduct }) => {
    const cartId = await carts.createWithItem(sampleProduct.id, 3);

    const res = await carts.updateQuantity(cartId, sampleProduct.id, 5);

    expect(res.status()).toBe(200);
    expect((await res.json()).result).toBe('item added or updated');

    const cart = await carts.get(cartId);
    const item = (await cart.json()).cart_items.find(
      (i: { product_id: string }) => i.product_id === sampleProduct.id,
    );
    expect(item.quantity).toBe(5);
  });

  test('API_CART_07 - Xóa một sản phẩm khỏi giỏ hàng', async ({ carts, sampleProduct }) => {
    const cartId = await carts.createWithItem(sampleProduct.id, 3);

    const res = await carts.removeProduct(cartId, sampleProduct.id);

    expect(res.status()).toBe(204);
    expect(await res.text()).toBe('');

    const cart = await carts.get(cartId);
    const items: { product_id: string }[] = (await cart.json()).cart_items;
    expect(items.some((i) => i.product_id === sampleProduct.id)).toBe(false);
  });

  test('API_CART_08 - Xóa giỏ hàng', async ({ carts }) => {
    const created = await carts.create();
    expect(created.status()).toBe(201);
    const cartId = (await created.json()).id as string;

    const res = await carts.remove(cartId);

    expect(res.status()).toBe(204);
    expect(await res.text()).toBe('');

    const after = await carts.get(cartId);
    expect(after.status()).toBe(404);
  });
});
