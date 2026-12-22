import { test, expect } from '../fixtures/api-fixtures';
import { PAYMENT_BNPL } from '../data/test-data';
import { expectStatus } from '../utils/assertions';

test.describe('Payment API', () => {
  test('API_PAYMENT_01 - Kiểm tra thanh toán với phương thức hợp lệ', async ({ payment }) => {
    const res = await payment.check(PAYMENT_BNPL);

    await expectStatus(res, 200);
    expect((await res.json()).message).toBe('Payment was successful');
  });

  test('API_PAYMENT_02 - Kiểm tra thanh toán khi thiếu thông tin bắt buộc của phương thức', async ({ payment }) => {
    // Phương thức buy-now-pay-later nhưng không có payment_details.monthly_installments
    const res = await payment.check({ payment_method: PAYMENT_BNPL.payment_method });

    await expectStatus(res, 422);
    expect(await res.text()).not.toContain('Payment was successful');
  });

  // Ghi chú (phát hiện khi chạy thử): POST /payment/check với body {} (thiếu hẳn
  // payment_method) vẫn trả 200 thay vì lỗi validation -> có thể ghi vào báo cáo như một lỗi của hệ thống.
});
