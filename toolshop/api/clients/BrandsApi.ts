import { BaseApi } from './BaseApi';

export class BrandsApi extends BaseApi {
  /** GET /brands */
  list() {
    return this.request.get(this.url('/brands'), { headers: this.headers() });
  }
}
