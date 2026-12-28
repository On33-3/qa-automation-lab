const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Returns the app URL and throws for any non-local host, so no request ever leaves this machine. */
export function localBaseUrl(value = process.env.BASE_URL ?? 'http://localhost:3000'): string {
  const { hostname } = new URL(value);
  if (!LOCAL_HOSTS.has(hostname)) {
    throw new Error(`Refusing to run against non-local host "${hostname}". Only the local container is allowed.`);
  }
  return value;
}
