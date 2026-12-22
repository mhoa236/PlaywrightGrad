import { APIResponse } from '@playwright/test';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Server demo dùng chung nên thỉnh thoảng trả lỗi tạm thời (5xx, 429).
 * Chỉ dùng cho các bước CHUẨN BỊ dữ liệu (đăng nhập, tạo user...), không dùng cho
 * lệnh gọi đang được kiểm thử, để không che mất lỗi thật.
 */
export async function retryTransient(
  fn: () => Promise<APIResponse>,
  attempts = 3,
  delayMs = 1500,
): Promise<APIResponse> {
  let res = await fn();
  for (let i = 1; i < attempts && (res.status() >= 500 || res.status() === 429); i++) {
    await sleep(delayMs * i);
    res = await fn();
  }
  return res;
}

export { sleep };
