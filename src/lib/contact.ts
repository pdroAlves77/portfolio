export function contactEmail(value: string | undefined): string | null {
  const email = value?.trim();
  if (!email || !/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)) return null;
  return email;
}

export function siteUrl(value: string | undefined): URL | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return undefined;
    return new URL(url.origin);
  } catch {
    return undefined;
  }
}
