import { expect } from '@playwright/test';
import { BaseApi } from './BaseApi';

export class AuthApi extends BaseApi {
  /** POST /users/login */
  login(email: string, password: string) {
    return this.request.post(this.url('/users/login'), {
      headers: this.headers(),
      data: { email, password },
    });
  }

  /** Đăng nhập và trả về access_token (dùng cho phần chuẩn bị dữ liệu). */
  async getToken(email: string, password: string): Promise<string> {
    const res = await this.login(email, password);
    expect(res.status(), `Đăng nhập thất bại với ${email}`).toBe(200);
    const body = await res.json();
    return body.access_token as string;
  }
}
