import { test, expect } from '../fixtures/api-fixtures';
import { buildInvoiceBody } from '../data/test-data';
import { expectStatus } from '../utils/assertions';

test.describe('Invoice API', () => {
  test('API_INVOICE_01 - Tạo hóa đơn với giỏ hàng và địa chỉ hợp lệ', async ({ carts, invoices, sampleProduct, customerToken, customerBilling }) => {
    test.fail(true, 'Lỗi đã biết của Toolshop: <billing_country> không được validate đúng, nên test này sẽ fail');
    const cartId = await carts.createWithItem(sampleProduct.id, 2);

    const res = await invoices.createWithRetry(buildInvoiceBody(cartId, customerBilling), customerToken);

    await expectStatus(res, 201);
    const body = await res.json();
    expect(body.id).toBeTruthy();
    expect(body.invoice_number).toMatch(/^INV-/);
    expect(body.status).toBeTruthy();
    expect(body.billing_street).toBe(customerBilling.billing_street);
    expect(body.billing_city).toBe(customerBilling.billing_city);
    expect(body.billing_country).toBe(customerBilling.billing_country);
    expect(body.invoicelines.length).toBeGreaterThan(0);
    const line = body.invoicelines.find(
      (l: { product_id: string }) => l.product_id === sampleProduct.id,
    );
    expect(line).toBeTruthy();
    expect(line.quantity).toBe(2);
  });

  test('API_INVOICE_02 - Tạo hóa đơn với thành phố không thuộc quốc gia đã chọn', async ({ carts, invoices, sampleProduct, customerToken, customerBilling }) => {
    const cartId = await carts.createWithItem(sampleProduct.id, 1);
    // Giữ nguyên quốc gia và mã bưu chính, đổi sang thành phố không thuộc quốc gia đó
    const mismatch = { ...customerBilling, billing_city: 'Berlin' };

    const res = await invoices.create(buildInvoiceBody(cartId, mismatch), customerToken);

    await expectStatus(res, 422);
    const body = await res.json();
    expect(Array.isArray(body.billing_country)).toBe(true);
    expect(body.billing_country[0]).toContain('does not match');
    expect(body.id).toBeUndefined();
  });

  test('API_INVOICE_03 - Tạo hóa đơn khi không gửi token', async ({ carts, invoices, sampleProduct, customerBilling }) => {
    const cartId = await carts.createWithItem(sampleProduct.id, 1);

    const res = await invoices.create(buildInvoiceBody(cartId, customerBilling));

    await expectStatus(res, 401);
    const body = await res.json().catch(() => ({}));
    expect(body.id).toBeUndefined();
  });

  test('API_INVOICE_04 - Customer xem danh sách hóa đơn của mình', async ({ carts, invoices, users, sampleProduct, customerToken, customerBilling }) => {
    // Chuẩn bị: đảm bảo customer có ít nhất 1 hóa đơn
    const cartId = await carts.createWithItem(sampleProduct.id, 1);
    const created = await invoices.createWithRetry(buildInvoiceBody(cartId, customerBilling), customerToken);
    await expectStatus(created, 201);

    const me = await (await users.me(customerToken)).json();
    const res = await invoices.list(customerToken, 1);

    await expectStatus(res, 200);
    const body = await res.json();
    expect(body.current_page).toBe(1);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
    for (const inv of body.data) {
      expect(inv.user_id).toBe(me.id);
      for (const key of ['invoice_number', 'status', 'total', 'invoicelines']) {
        expect(inv).toHaveProperty(key);
      }
    }
  });

  test('API_INVOICE_05 - Xem chi tiết hóa đơn của chính mình', async ({ carts, invoices, sampleProduct, customerToken, customerBilling }) => {
    const cartId = await carts.createWithItem(sampleProduct.id, 1);
    const created = await invoices.createWithRetry(buildInvoiceBody(cartId, customerBilling), customerToken);
    await expectStatus(created, 201);
    const invoiceId = (await created.json()).id as string;

    const res = await invoices.getById(invoiceId, customerToken);

    await expectStatus(res, 200);
    const body = await res.json();
    expect(body.id).toBe(invoiceId);
    expect(body.invoice_number).toMatch(/^INV-/);
    expect(typeof body.total).toBe('number');
    expect(typeof body.subtotal).toBe('number');
    expect(body.invoicelines.length).toBeGreaterThan(0);
    for (const l of body.invoicelines) {
      for (const key of ['product_id', 'unit_price', 'quantity']) {
        expect(l).toHaveProperty(key);
      }
    }
  });
});
