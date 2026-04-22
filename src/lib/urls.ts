export function sanitizeExternalUrl(value: string | null | undefined): string | undefined {
  const raw = value?.trim();

  if (!raw) {
    return undefined;
  }

  try {
    const url = new URL(raw);

    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function sanitizeHref(value: string | null | undefined): string | undefined {
  const raw = value?.trim();

  if (!raw) {
    return undefined;
  }

  if (raw.startsWith("/")) {
    return raw;
  }

  if (raw.startsWith("#")) {
    return raw;
  }

  if (raw.startsWith("mailto:")) {
    const email = sanitizeEmailAddress(raw.slice("mailto:".length));

    return email ? `mailto:${email}` : undefined;
  }

  if (raw.startsWith("tel:")) {
    const phone = sanitizePhoneNumber(raw.slice("tel:".length));

    return phone ? `tel:${phone}` : undefined;
  }

  return sanitizeExternalUrl(raw);
}

export function sanitizeEmailAddress(value: string | null | undefined): string | undefined {
  const email = value?.trim();

  if (!email) {
    return undefined;
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
}

export function sanitizePhoneNumber(value: string | null | undefined): string | undefined {
  const normalized = value?.replace(/[^\d+]/g, "").trim();

  if (!normalized) {
    return undefined;
  }

  if (!/^\+?\d{6,20}$/.test(normalized)) {
    return undefined;
  }

  return normalized;
}
