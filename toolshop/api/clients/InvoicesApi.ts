import { BaseApi } from './BaseApi';
import { sleep } from '../utils/retry';

export class InvoicesApi extends BaseApi {
  /** POST /invoices */
  create(data: Record<string, unknown>, token?: string) {
    return this.request.post(this.url('/invoices'), {
      headers: this.headers(token),
      data,
    });
  }

  /**
   * Tạo hóa đơn có thử lại. Bước kiểm tra địa chỉ của server demo (tra cứu mã bưu chính)
   * thỉnh thoảng trả 422 "billing_country does not match" dù địa chỉ hợp lệ;
   * thử lại cùng địa chỉ thì được chấp nhận. Chỉ dùng cho luồng hợp lệ / chuẩn bị dữ liệu.
   */
  async createWithRetry(data: Record<string, unknown>, token?: string, attempts = 3) {
    let res = await this.create(data, token);
    for (
      let i = 1;
      i < attempts && res.status() === 422 && (await res.text()).includes('does not match');
      i++
    ) {
      await sleep(1500 * i);
      res = await this.create(data, token);
    }
    return res;
  }

  /** GET /invoices?page= */
  list(token?: string, page = 1) {
    return this.request.get(this.url('/invoices'), {
      headers: this.headers(token),
      params: { page },
    });
  }

  /** GET /invoices/{invoiceId} */
  getById(id: string, token?: string) {
    return this.request.get(this.url(`/invoices/${id}`), { headers: this.headers(token) });
  }
}
