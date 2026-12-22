import { APIResponse } from '@playwright/test';

/**
 * Kiểm tra status code; khi sai sẽ in kèm URL và body response
 * để biết ngay lý do (VD: lỗi validation 422 nêu rõ trường nào sai).
 */
export async function expectStatus(
  res: APIResponse,
  expected: number | number[],
): Promise<void> {
  const allowed = Array.isArray(expected) ? expected : [expected];
  if (allowed.includes(res.status())) return;

  const body = (await res.text()).slice(0, 800);
  throw new Error(
    `${res.url()}\n` +
      `Expected status: ${allowed.join(' | ')}\n` +
      `Received status: ${res.status()}\n` +
      `Response body: ${body}`,
  );
}
