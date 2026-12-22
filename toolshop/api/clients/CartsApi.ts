import { BaseApi } from './BaseApi';
import { expectStatus } from '../utils/assertions';

export class CartsApi extends BaseApi {
  /** POST /carts */
  create() {
    return this.request.post(this.url('/carts'), { headers: this.headers() });
  }

  /** POST /carts/{id} */
  addItem(cartId: string, productId: string, quantity: number) {
    return this.request.post(this.url(`/carts/${cartId}`), {
      headers: this.headers(),
      data: { product_id: productId, quantity },
    });
  }

  /** GET /carts/{cartId} */
  get(cartId: string) {
    return this.request.get(this.url(`/carts/${cartId}`), { headers: this.headers() });
  }

  /** PUT /carts/{cartId}/product/quantity */
  updateQuantity(cartId: string, productId: string, quantity: number) {
    return this.request.put(this.url(`/carts/${cartId}/product/quantity`), {
      headers: this.headers(),
      data: { product_id: productId, quantity },
    });
  }

  /** DELETE /carts/{cartId}/product/{productId} */
  removeProduct(cartId: string, productId: string) {
    return this.request.delete(this.url(`/carts/${cartId}/product/${productId}`), {
      headers: this.headers(),
    });
  }

  /** DELETE /carts/{cartId} */
  remove(cartId: string) {
    return this.request.delete(this.url(`/carts/${cartId}`), { headers: this.headers() });
  }

  /** Chuẩn bị dữ liệu: tạo giỏ hàng và thêm 1 sản phẩm, trả về cartId. */
  async createWithItem(productId: string, quantity = 3): Promise<string> {
    const created = await this.create();
    await expectStatus(created, 201);
    const cartId = (await created.json()).id as string;
    const added = await this.addItem(cartId, productId, quantity);
    await expectStatus(added, 200);
    return cartId;
  }
}
