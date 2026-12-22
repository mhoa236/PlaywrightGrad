import { BaseApi } from './BaseApi';

export class PaymentApi extends BaseApi {
  /** POST /payment/check */
  check(data: Record<string, unknown>) {
    return this.request.post(this.url('/payment/check'), {
      headers: this.headers(),
      data,
    });
  }
}
