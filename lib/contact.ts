export const EMAIL_USER = "job.adyshaputra";
export const EMAIL_DOMAIN = "gmail.com";

export function getEmailAddress(): string {
  return `${EMAIL_USER}@${EMAIL_DOMAIN}`;
}

export function getMailtoHref(): string {
  return `mailto:${getEmailAddress()}`;
}

// Server-rendered fallback: percent-encoding keeps the address out of the raw
// HTML while still opening a mail client before the client bundle hydrates.
export function getEncodedMailtoHref(): string {
  return `mailto:${EMAIL_USER}%40${EMAIL_DOMAIN}`;
}
