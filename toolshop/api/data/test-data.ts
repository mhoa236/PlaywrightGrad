// Dữ liệu dùng chung cho bộ test API Toolshop

export const BASE_URL =
  process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

// Tài khoản admin demo của Toolshop
export const ADMIN = {
  email: process.env.TOOLSHOP_ADMIN_EMAIL ?? 'admin@practicesoftwaretesting.com',
  password: process.env.TOOLSHOP_ADMIN_PASSWORD ?? 'welcome01',
};

// ID hợp lệ về định dạng nhưng không tồn tại
export const NON_EXISTENT_ID = '00000000000000000000000000';

export interface Address {
  street: string;
  house_number: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
}

export interface NewUser {
  first_name: string;
  last_name: string;
  address: Address;
  phone: string;
  dob: string;
  password: string;
  email: string;
}

export function uniqueEmail(prefix = 'tc'): string {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1e6)}@example.com`;
}

export function buildNewUser(overrides: Partial<NewUser> = {}): NewUser {
  return {
    first_name: 'John',
    last_name: 'Doe',
    address: {
      // Địa chỉ đã được kiểm tra thành công trên trang checkout của Toolshop
      // (API xác thực địa chỉ thanh toán bằng tra cứu mã bưu chính).
      street: 'Lessie Fort',
      house_number: '219',
      city: 'South Ignatius',
      state: 'North Dakota',
      country: 'VN',
      postal_code: '11720',
    },
    phone: '0987654321',
    dob: '1990-01-15',
    password: 'Test@12345a',
    email: uniqueEmail(),
    ...overrides,
  };
}

// ---- Hóa đơn ----
export interface Billing {
  billing_street: string;
  billing_city: string;
  billing_state: string;
  billing_country: string;
  billing_postal_code: string;
}

/**
 * Địa chỉ thanh toán lấy từ chính địa chỉ của tài khoản (GET /users/me).
 * API kiểm tra thành phố có thuộc quốc gia hay không, nên dùng dữ liệu
 * mà hệ thống đã chấp nhận thay vì tự đặt cặp thành phố - quốc gia.
 */
export function billingFromAddress(address: Partial<Address>): Billing {
  return {
    billing_street: `${address.street ?? ''} ${address.house_number ?? ''}`.trim(),
    billing_city: address.city ?? '',
    billing_state: address.state ?? '',
    billing_country: address.country ?? '',
    billing_postal_code: address.postal_code ?? '',
  };
}

export function buildInvoiceBody(cartId: string, billing: Billing) {
  return {
    ...billing,
    payment_method: 'bank-transfer',
    cart_id: cartId,
    payment_details: {
      bank_name: 'Test Bank',
      account_name: 'John Doe',
      account_number: '1234567890',
    },
  };
}

// ---- Thanh toán ----
// Phương thức buy-now-pay-later yêu cầu thêm payment_details.monthly_installments
export const PAYMENT_BNPL = {
  payment_method: 'buy-now-pay-later',
  payment_details: { monthly_installments: '3' },
};