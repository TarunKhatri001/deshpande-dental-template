/**
 * Business configuration loader.
 *
 * Imports the active business config, validates it at build time and exports
 * it deep-frozen so accidental mutation fails fast. This module must NOT
 * import src/data/websiteData.json — the authoritative domain and other
 * infrastructure SEO values come from the business config itself.
 */
import businessConfig from "./business.js";
import { validateBusinessConfig } from "./validateBusinessConfig.js";

/**
 * Recursively freeze an object/array so nested values are immutable.
 * @param {unknown} value
 * @returns {unknown}
 */
function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Object.keys(value)) {
      deepFreeze(value[key]);
    }
  }
  return value;
}

validateBusinessConfig(businessConfig);

/**
 * The validated, immutable business configuration.
 * @type {import('./business.types').BusinessConfig}
 */
export const business = /** @type {import('./business.types').BusinessConfig} */ (
  deepFreeze(businessConfig)
);

/**
 * Authoritative site URL (with trailing slash), e.g. for robots/sitemap.
 * @returns {string}
 */
export function getSiteUrl() {
  return business.seo.siteUrl;
}