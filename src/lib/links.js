/**
 * Link builders — pure string assembly only.
 *
 * These helpers never trim, sanitize, normalize, add country codes, remove
 * punctuation or otherwise alter the provided values. Normalization of
 * existing data (e.g. WhatsApp numbers) is handled separately as explicit
 * bug-fix work, not implicitly here.
 */

/**
 * Build a WhatsApp deep link from the configured digits.
 * Example: whatsappUrl("918999730030") -> "https://wa.me/918999730030"
 * @param {string} value WhatsApp number digits as configured.
 * @returns {string}
 */
export function whatsappUrl(value) {
  return "https://wa.me/" + value;
}

/**
 * Build a tel: link from the configured phone value.
 * Example: telUrl("+918999730030") -> "tel:+918999730030"
 * @param {string} value Phone value as configured.
 * @returns {string}
 */
export function telUrl(value) {
  return "tel:" + value;
}

/**
 * Join a base URL and a path without creating double slashes.
 * joinUrl("https://example.com/", "/page") → "https://example.com/page"
 * joinUrl("https://example.com", "page") → "https://example.com/page"
 * @param {string} base — base URL, may or may not have a trailing slash.
 * @param {string} path — path, may or may not have a leading slash.
 * @returns {string}
 */
export function joinUrl(base, path) {
  const b = base.endsWith("/") ? base.slice(0, -1) : base;
  const p = path.startsWith("/") ? path : "/" + path;
  return b + p;
}
