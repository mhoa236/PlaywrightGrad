import { test as base, expect } from '@playwright/test';
import { AuthApi } from '../clients/AuthApi';
import { UsersApi } from '../clients/UsersApi';
import { ProductsApi } from '../clients/ProductsApi';
import { CartsApi } from '../clients/CartsApi';
import { InvoicesApi } from '../clients/InvoicesApi';
import { PaymentApi } from '../clients/PaymentApi';
import { CategoriesApi } from '../clients/CategoriesApi';
import { BrandsApi } from '../clients/BrandsApi';
import { ADMIN, Address, Billing, billingFromAddress } from '../data/test-data';

export interface SampleProduct {
  id: string;
  name: string;
  price: number;
  category_id: string;
  brand_id: string;
  product_image_id: string;
}

type ApiClients = {
  auth: AuthApi;
  users: UsersApi;
  products: ProductsApi;
  carts: CartsApi;
  invoices: InvoicesApi;
  payment: PaymentApi;
  categories: CategoriesApi;
  brands: BrandsApi;
};

export interface TestCustomer {
  id: string;
  email: string;
  password: string;
  address: Address;
  token: string;
}

type WorkerData = {
  customer: TestCustomer;
  adminToken: string;
  customerToken: string;
  sampleProduct: SampleProduct;
  customerBilling: Billing;
};

export const test = base.extend<ApiClients, WorkerData>({
  // ---- client theo từng test ----
  auth: async ({ request }, use) => use(new AuthApi(request)),
  users: async ({ request }, use) => use(new UsersApi(request)),
  products: async ({ request }, use) => use(new ProductsApi(request)),
  carts: async ({ request }, use) => use(new CartsApi(request)),
  invoices: async ({ request }, use) => use(new InvoicesApi(request)),
  payment: async ({ request }, use) => use(new PaymentApi(request)),
  categories: async ({ request }, use) => use(new CategoriesApi(request)),
  brands: async ({ request }, use) => use(new BrandsApi(request)),

  // ---- dữ liệu dùng chung cho mỗi worker (token sống 300 giây) ----
  adminToken: [
    async ({ playwright }, use) => {
      const ctx = await playwright.request.newContext();
      await use(await new AuthApi(ctx).getToken(ADMIN.email, ADMIN.password));
      await ctx.dispose();
    },
    { scope: 'worker' },
  ],

  // Customer riêng cho mỗi worker: đăng ký mới, dùng xong thì xóa.
  // Không dùng tài khoản demo dùng chung vì API khóa tài khoản (423) khi đăng nhập sai nhiều lần.
  customer: [
    async ({ playwright, adminToken }, use) => {
      const ctx = await playwright.request.newContext();
      const users = new UsersApi(ctx);
      const { id, data } = await users.createUser();
      const token = await new AuthApi(ctx).getToken(data.email, data.password);

      await use({ id, email: data.email, password: data.password, address: data.address, token });

      await users.remove(id, adminToken); // dọn dẹp (best-effort)
      await ctx.dispose();
    },
    { scope: 'worker' },
  ],

  customerToken: [
    async ({ customer }, use) => use(customer.token),
    { scope: 'worker' },
  ],

  // Địa chỉ thanh toán hợp lệ, lấy từ địa chỉ đã đăng ký của customer
  customerBilling: [
    async ({ customer }, use) => use(billingFromAddress(customer.address)),
    { scope: 'worker' },
  ],

  // Một sản phẩm có sẵn, lấy động từ GET /products (ID đổi khi dữ liệu được tạo lại)
  sampleProduct: [
    async ({ playwright }, use) => {
      const ctx = await playwright.request.newContext();
      const res = await new ProductsApi(ctx).list({ page: 1 });
      expect(res.status()).toBe(200);
      const first = (await res.json()).data[0];
      await use({
        id: first.id,
        name: first.name,
        price: Number(first.price),
        category_id: first.category.id,
        brand_id: first.brand.id,
        product_image_id: first.product_image.id,
      });
      await ctx.dispose();
    },
    { scope: 'worker' },
  ],
});

export { expect };