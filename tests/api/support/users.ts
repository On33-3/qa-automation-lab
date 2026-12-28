import { randomUUID } from 'node:crypto';
import type { APIRequestContext } from '@playwright/test';

export interface Credentials {
  email: string;
  password: string;
}

/** Registers a new user so that tests never share data. Fails loudly if the setup itself breaks. */
export async function createUser(request: APIRequestContext): Promise<Credentials> {
  const credentials = { email: `qa-${randomUUID()}@example.test`, password: `Pw-${randomUUID().slice(0, 16)}` };
  const response = await request.post('/api/Users/', {
    data: {
      ...credentials,
      passwordRepeat: credentials.password,
      securityQuestion: { id: 1 },
      securityAnswer: 'test',
    },
  });
  if (!response.ok()) {
    throw new Error(`User setup failed with status ${response.status()}`);
  }
  return credentials;
}
