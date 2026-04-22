const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function normalizePreviewToken(value?: string): string | undefined {
  const token = value?.trim();

  if (!token || token.length > 100 || !UUID_PATTERN.test(token)) {
    return undefined;
  }

  return token;
}
