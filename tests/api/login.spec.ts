import { expect, test } from '@playwright/test';
import { createUser } from './support/users.js';

test.describe('POST /rest/user/login', () => {
  test('returns a token for valid credentials', { tag: '@smoke' }, async ({ request }) => {
    const user = await createUser(request);

    const response = await request.post('/rest/user/login', { data: user });
    expect(response.status()).toBe(200);


    const body = await response.json();
    expect(body.authentication?.token).toBeTruthy();
    expect(typeof body.authentication?.token).toBe('string');

  });

  test('rejects a wrong password', async ({ request }) => {
    const user = await createUser(request);

    const response = await request.post('/rest/user/login', {
      data: { email: user.email, password: `${user.password}-wrong` },
    });

    expect(response.status()).toBe(401);
    const body = await response.text();
    expect(body).toBe('Invalid email or password.');

  });
});
