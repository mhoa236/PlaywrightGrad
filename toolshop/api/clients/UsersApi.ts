import { expect } from '@playwright/test';
import { BaseApi } from './BaseApi';
import { buildNewUser, NewUser } from '../data/test-data';

export class UsersApi extends BaseApi {
  /** POST /users/register */
  register(data: Partial<NewUser>) {
    return this.request.post(this.url('/users/register'), {
      headers: this.headers(),
      data,
    });
  }

  /** GET /users/me */
  me(token?: string) {
    return this.request.get(this.url('/users/me'), { headers: this.headers(token) });
  }

  /** GET /users?page= */
  list(token?: string, page = 1) {
    return this.request.get(this.url('/users'), {
      headers: this.headers(token),
      params: { page },
    });
  }

  /** GET /users/{userId} */
  getById(id: string, token?: string) {
    return this.request.get(this.url(`/users/${id}`), { headers: this.headers(token) });
  }

  /** PUT /users/{userId} */
  update(id: string, data: Record<string, unknown>, token?: string) {
    return this.request.put(this.url(`/users/${id}`), {
      headers: this.headers(token),
      data,
    });
  }

  /** DELETE /users/{userId} */
  remove(id: string, token?: string) {
    return this.request.delete(this.url(`/users/${id}`), { headers: this.headers(token) });
  }

  /** Tạo nhanh một người dùng mới (chuẩn bị dữ liệu) và trả về id + dữ liệu đã gửi. */
  async createUser(overrides: Partial<NewUser> = {}) {
    const data = buildNewUser(overrides);
    const res = await this.register(data);
    expect(res.status(), 'Không tạo được người dùng để chuẩn bị dữ liệu').toBe(201);
    const body = await res.json();
    return { id: body.id as string, data };
  }
}
