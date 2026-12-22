import { test, expect } from '../fixtures/api-fixtures';
import { buildNewUser } from '../data/test-data';
import { expectStatus } from '../utils/assertions';

test.describe('User API', () => {
  test('API_USER_01 - Đăng ký tài khoản mới với dữ liệu hợp lệ', async ({ users, adminToken }) => {
    const newUser = buildNewUser();
    const res = await users.register(newUser);

    expect(res.status()).toBe(201);
    expect(res.headers()['content-type']).toContain('application/json');
    const body = await res.json();
    try {
      expect(typeof body.id).toBe('string');
      expect(body.id).not.toBe('');
      expect(body.created_at).toBeTruthy();
      expect(body.first_name).toBe(newUser.first_name);
      expect(body.last_name).toBe(newUser.last_name);
      expect(body.email).toBe(newUser.email);
      expect(body.phone).toBe(newUser.phone);
      expect(body.dob).toBe(newUser.dob);
      expect(body.address).toMatchObject({ ...newUser.address });
      expect(body).not.toHaveProperty('password');
    } finally {
      if (body?.id) await users.remove(body.id, adminToken); // dọn dẹp
    }
  });

  test('API_USER_02 - Đăng ký với email đã tồn tại', async ({ users, customer }) => {
    const res = await users.register(buildNewUser({ email: customer.email }));

    // Lỗi client (thực tế server trả 409); nếu 5xx thì đó là lỗi của hệ thống
    await expectStatus(res, [409, 422]);
    const text = (await res.text()).toLowerCase();
    expect(text).toMatch(/email|exist/);
    expect((await res.json()).id).toBeUndefined();
  });

  test('API_USER_03 - Đăng ký thiếu các trường bắt buộc (email, password)', async ({ users }) => {
    const res = await users.register({ first_name: 'John', last_name: 'Doe' });

    expect(res.status()).toBe(422);
    const text = (await res.text()).toLowerCase();
    expect(text).toContain('email');
    expect(text).toContain('password');
    expect((await res.json()).id).toBeUndefined();
  });

  test('API_USER_04 - Đăng nhập với email và mật khẩu hợp lệ', async ({ auth, customer }) => {
    const res = await auth.login(customer.email, customer.password);

    await expectStatus(res, 200);
    const body = await res.json();
    expect(typeof body.access_token).toBe('string');
    expect(body.access_token.length).toBeGreaterThan(0);
    expect(body.token_type).toBe('bearer');
    expect(body.expires_in).toBe(300);
  });

  test('API_USER_05 - Đăng nhập với mật khẩu sai', async ({ users, auth, adminToken }) => {
    // Dùng user riêng: đăng nhập sai nhiều lần sẽ làm tài khoản bị khóa (423)
    const { id, data } = await users.createUser();
    try {
      const res = await auth.login(data.email, 'wrong_password');

      await expectStatus(res, 401);
      const body = await res.json();
      expect(body.access_token).toBeUndefined();
    } finally {
      await users.remove(id, adminToken); // dọn dẹp
    }
  });

  test('API_USER_06 - Lấy thông tin người dùng hiện tại với token hợp lệ', async ({ users, customer, customerToken }) => {
    const res = await users.me(customerToken);

    await expectStatus(res, 200);
    const body = await res.json();
    expect(body.id).toBe(customer.id);
    expect(body.email).toBe(customer.email);
    for (const key of ['id', 'first_name', 'last_name', 'dob', 'created_at', 'address']) {
      expect(body).toHaveProperty(key);
    }
    expect(typeof body.totp_enabled).toBe('boolean');
  });

  test('API_USER_07 - Lấy thông tin người dùng hiện tại khi không gửi token', async ({ users }) => {
    const res = await users.me();

    expect(res.status()).toBe(401);
    const body = await res.json();
    expect(body.email).toBeUndefined();
    expect(body.first_name).toBeUndefined();
  });

  test('API_USER_08 - Admin lấy danh sách người dùng có phân trang', async ({ users, adminToken }) => {
    const res = await users.list(adminToken, 1);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.current_page).toBe(1);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data.length).toBeLessThanOrEqual(body.per_page);
    for (const key of ['from', 'to', 'per_page', 'last_page', 'total']) {
      expect(body).toHaveProperty(key);
    }
  });

  test('API_USER_09 - Customer (không phải admin) lấy danh sách người dùng', async ({ users, customerToken }) => {
    const res = await users.list(customerToken, 1);

    // Dự kiến 403 (hoặc 401 tùy cài đặt) - quan trọng là KHÔNG được trả 200
    expect([401, 403]).toContain(res.status());
    const body = await res.json();
    expect(body.data).toBeUndefined();
  });

  test('API_USER_10 - Admin xem chi tiết một người dùng theo ID', async ({ users, adminToken }) => {
    const listRes = await users.list(adminToken, 1);
    expect(listRes.status()).toBe(200);
    const userId = (await listRes.json()).data[0].id as string;

    const res = await users.getById(userId, adminToken);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(userId);
    for (const key of ['first_name', 'last_name', 'email', 'address', 'enabled', 'role', 'failed_login_attempts']) {
      expect(body).toHaveProperty(key);
    }
  });

  test('API_USER_11 - Cập nhật thông tin người dùng với dữ liệu hợp lệ', async ({ users, auth, adminToken }) => {
    const { id, data } = await users.createUser();
    try {
      const token = await auth.getToken(data.email, data.password);
      // Không gửi password để tránh đổi mật khẩu khi chỉ cập nhật hồ sơ
      const { password, ...profile } = data;
      void password;

      const res = await users.update(id, { ...profile, first_name: 'Johnny' }, token);

      expect(res.status()).toBe(200);
      expect((await res.json()).success).toBe(true);

      const me = await users.me(token);
      expect(me.status()).toBe(200);
      expect((await me.json()).first_name).toBe('Johnny');
    } finally {
      await users.remove(id, adminToken); // dọn dẹp
    }
  });

  test('API_USER_12 - Admin xóa người dùng theo ID', async ({ users, adminToken }) => {
    const { id } = await users.createUser(); // chỉ xóa user do bộ test tạo ra

    const del = await users.remove(id, adminToken);

    expect(del.status()).toBe(204);
    expect(await del.text()).toBe('');

    const after = await users.getById(id, adminToken);
    expect(after.status()).toBe(404);
  });
});