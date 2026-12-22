import { APIRequestContext } from '@playwright/test';
import { BASE_URL } from '../data/test-data';

export abstract class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}

  protected url(path: string): string {
    return `${BASE_URL}${path}`;
  }

  protected headers(token?: string): Record<string, string> {
    return {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }
}
