import { BaseApi } from './BaseApi';

export class CategoriesApi extends BaseApi {
  /** GET /categories */
  list() {
    return this.request.get(this.url('/categories'), { headers: this.headers() });
  }

  /** GET /categories/search?q= */
  search(q: string) {
    return this.request.get(this.url('/categories/search'), {
      headers: this.headers(),
      params: { q },
    });
  }
}
