import { BaseApi } from './BaseApi';

export class ProductsApi extends BaseApi {
  /** GET /products (by_brand, by_category, is_rental, between, sort, page) */
  list(params: Record<string, string | number> = {}) {
    return this.request.get(this.url('/products'), {
      headers: this.headers(),
      params,
    });
  }

  /** GET /products/{productId} */
  getById(id: string) {
    return this.request.get(this.url(`/products/${id}`), { headers: this.headers() });
  }

  /** GET /products/search?q=&page= */
  search(q: string, page = 1) {
    return this.request.get(this.url('/products/search'), {
      headers: this.headers(),
      params: { q, page },
    });
  }

  /** POST /products */
  create(data: Record<string, unknown>, token?: string) {
    return this.request.post(this.url('/products'), {
      headers: this.headers(token),
      data,
    });
  }

  /** DELETE /products/{id} - chỉ dùng để dọn dẹp (không nằm trong phần phân tích endpoint). */
  remove(id: string, token?: string) {
    return this.request.delete(this.url(`/products/${id}`), { headers: this.headers(token) });
  }
}
