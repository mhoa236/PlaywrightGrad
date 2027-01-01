import { test as base, expect } from '@playwright/test';

export const test = base.extend<{ diagnostics: void }>({
  diagnostics: [
    async ({ page }, use, testInfo) => {
      const logs: string[] = [];
      const t0 = Date.now();
      const at = () => `[+${((Date.now() - t0) / 1000).toFixed(1)}s]`;

      page.on('response', r => {
        if (r.status() >= 400)
          logs.push(`${at()} HTTP ${r.status()} ${r.request().method()} ${r.url()}`);
      });
      page.on('requestfailed', r =>
        logs.push(`${at()} FAILED ${r.url()} ${r.failure()?.errorText}`));
      page.on('pageerror', e => logs.push(`${at()} PAGEERROR ${e.message}`));
      page.on('console', m => {
        if (m.type() === 'error') logs.push(`${at()} CONSOLE ${m.text()}`);
      });

      await use();

      if (logs.length) {
        await testInfo.attach('browser-diagnostics', {
          body: logs.join('\n'),
          contentType: 'text/plain',
        });
      }
    },
    { auto: true },
  ],
});

export { expect };