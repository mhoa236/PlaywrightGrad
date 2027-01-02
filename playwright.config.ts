import { defineConfig, devices } from '@playwright/test';

const SAUCEDEMO = 'https://www.saucedemo.com';
const TOOLSHOP_API = 'https://api.practicesoftwaretesting.com';
const TOOLSHOP_UI = process.env.TOOLSHOP_UI_URL ?? 'https://practicesoftwaretesting.com';

export default defineConfig({
  testDir: './',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  timeout: 60_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    testIdAttribute: 'data-test',
    navigationTimeout: 45_000,
    actionTimeout: 15_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // SauceDemo (giao diện, đa trình duyệt)
    ...(
      [
        ['sdchromium', 'Desktop Chrome'],
        ['sdfirefox', 'Desktop Firefox'],
        ['sdwebkit', 'Desktop Safari'],
      ] as const
    ).map(([name, device]) => ({
      name,
      testMatch: '**/saucedemo/tests/*.spec.ts',
      use: { ...devices[device], baseURL: SAUCEDEMO },
    })),

    // Toolshop API
    {
      name: 'ts-api',
      testMatch: '**/toolshop/api/tests/*.spec.ts',
      fullyParallel: false,
      workers: 1,
      retries: 1,
      use: { baseURL: TOOLSHOP_API },
    },

    // Toolshop UI
    {
      name: 'ts-ui',
      testMatch: '**/toolshop/ui/tests/*.spec.ts',
      retries: process.env.CI ? 2 : 1,
      use: { ...devices['Desktop Chrome'], baseURL: TOOLSHOP_UI },
    },
  ],
});