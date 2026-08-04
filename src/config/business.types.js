/**
 * Business configuration type definitions (JSDoc only — no TypeScript).
 *
 * These typedefs are referenced from business.js, validateBusinessConfig.js
 * and index.js via `import('./business.types').BusinessConfig` style JSDoc
 * type imports.
 */

/**
 * A navigation link entry used by the header and footer menus.
 * @typedef {Object} NavItem
 * @property {string} name Visible link label.
 * @property {string} href Internal path ("/services"), hash link ("/#machines")
 *   or absolute URL ("https://wa.me/...").
 */

/**
 * An image reference (public asset path + alt text).
 * @typedef {Object} ImageRef
 * @property {string} src Public asset path, e.g. "/assets/uploads/logo.webp".
 * @property {string} alt Alt text.
 */

/**
 * A social link entry. The "whatsapp" platform derives its URL from
 * contact.whatsapp at render time; all other platforms require `url`.
 * @typedef {Object} SocialLink
 * @property {"instagram" | "facebook" | "whatsapp" | "youtube" | "google"} platform
 * @property {string} [url] Absolute URL. Required unless platform is "whatsapp".
 */

/**
 * Copyright notice rendered in the footer.
 * @typedef {Object} Copyright
 * @property {string} holder Rights holder name.
 * @property {number} year Fixed copyright year (dynamic year is a later phase).
 */

/**
 * Business identity details.
 * @typedef {Object} Identity
 * @property {string} name Primary business name, e.g. "Deshpande Dental Care".
 * @property {string} [nameSuffix] Second styled name line, e.g. "& Implant Centre".
 * @property {string} [locationLabel] Short location label, e.g. "Solapur Clinic".
 * @property {string} city Primary city, used in templated headings.
 * @property {number} [foundedYear] Year the business was founded.
 * @property {string} [footerTagline] Short tagline shown in the footer.
 * @property {string} locale BCP-47 locale, e.g. "en_IN".
 * @property {Copyright} copyright Footer copyright notice.
 */

/**
 * Brand assets. The favicon is handled by replacing src/app/favicon.ico.
 * logoMonochrome is required because the current footer design renders it.
 * @typedef {Object} Branding
 * @property {ImageRef} logo Primary (header) logo.
 * @property {ImageRef} logoMonochrome Footer/monochrome logo variant.
 */

/**
 * Contact details.
 * @typedef {Object} Contact
 * @property {{ display: string, tel: string }} [phone] Human-readable display
 *   value and the value used for "tel:" links.
 * @property {string} [whatsapp] WhatsApp number digits (no "+", no spaces),
 *   used to build "https://wa.me/<digits>" links.
 * @property {string} [email] Contact email address.
 */

/**
 * Business hours.
 * @typedef {Object} Hours
 * @property {string} display Human-readable hours, e.g. "10am-8pm".
 * @property {string} opens 24h opening time, e.g. "10:00".
 * @property {string} closes 24h closing time, e.g. "20:00".
 * @property {string[]} dayOfWeek Days the business is open, e.g. ["Monday"].
 */

/**
 * Navigation structure.
 * @typedef {Object} Navigation
 * @property {NavItem[]} header Header menu links.
 * @property {NavItem[]} footer Footer "Links" column.
 */

/**
 * Infrastructure-level SEO values. Editable SEO copy (titles, descriptions,
 * keywords, per-page SEO) stays in src/data/websiteData.json.
 * @typedef {Object} Seo
 * @property {string} siteUrl Absolute site URL, e.g. "https://www.example.com/".
 * @property {string} [siteName] Short site name for OpenGraph siteName.
 * @property {string} [ogImage] Public asset path of the OpenGraph image.
 * @property {string} [ogImageAlt] Alt text for the OpenGraph image.
 */

/**
 * Attribution line rendered in the footer bottom bar.
 * @typedef {Object} Credits
 * @property {string} label Visible credit text.
 * @property {string} url Credit destination URL.
 */

/**
 * The full business configuration. One instance per cloned business project.
 * @typedef {Object} BusinessConfig
 * @property {string} id Stable identifier for the business, e.g. "deshpande-dental".
 * @property {Identity} identity
 * @property {Branding} branding
 * @property {Contact} contact
 * @property {Hours} [hours]
 * @property {SocialLink[]} [social]
 * @property {Navigation} navigation
 * @property {Seo} seo
 * @property {Credits} [credits]
 */

export {};