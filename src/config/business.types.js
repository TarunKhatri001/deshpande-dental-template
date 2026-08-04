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
 * Local-business structured-data values used to generate the home-page
 * JSON-LD block.
 * @typedef {Object} LocalSeoAddress
 * @property {string} streetAddress e.g. "131, Siddheshwar Peth, Civil Chowk"
 * @property {string} addressLocality e.g. "Solapur"
 * @property {string} postalCode e.g. "413003"
 * @property {string} addressCountry ISO 3166-1 alpha-2, e.g. "IN"
 *
 * @typedef {Object} LocalSeoGeo
 * @property {string} latitude e.g. "17.6599"
 * @property {string} longitude e.g. "75.9064"
 *
 * @typedef {Object} LocalSeo
 * @property {string} schemaType The @type value, e.g. "Dentist".
 * @property {string} [priceRange] e.g. "₹₹"
 * @property {LocalSeoAddress} address
 * @property {LocalSeoGeo} [geo]
 */

/**
 * Attribution line rendered in the footer bottom bar.
 * @typedef {Object} Credits
 * @property {string} label Visible credit text.
 * @property {string} url Credit destination URL.
 */

/**
 * Per-business brand colour configuration.
 * @typedef {Object} ThemeColors
 * @property {string} primary e.g. "#00B7FF"
 * @property {string} secondary e.g. "#11CAB7"
 * @property {string} ink e.g. "#08303E"
 * @property {string} inkHeading e.g. "#082F3E"
 * @property {string} inkDark e.g. "#02161e"
 * @property {string} accent e.g. "#1D7A8C"
 * @property {string} highlight e.g. "#ffd166"
 *
 * @typedef {Object} Theme
 * @property {ThemeColors} colors
 *
 * Presentation-level feature flags.  Used to control navigation visibility,
 * homepage section visibility, footer section visibility, and sitemap
 * inclusion.  Flags do NOT delete route files or prevent static generation.
 * @typedef {Object} Features
 * @property {boolean} services
 * @property {boolean} doctors
 * @property {boolean} machines
 * @property {boolean} branches
 * @property {boolean} cases
 * @property {boolean} testimonials
 * @property {boolean} blog
 * @property {boolean} gallery
 * @property {boolean} journals
 * @property {boolean} journey
 * @property {boolean} whatsappButton
 * @property {boolean} footerCta
 * @property {boolean} credits
 * @property {boolean} privacyPage
 * @property {boolean} termsPage
 *
 * The full business configuration. One instance per cloned business project.
 * @typedef {Object} BusinessConfig
 * @property {string} id Stable identifier for the business, e.g. "deshpande-dental".
 * @property {Identity} identity
 * @property {Branding} branding
 * @property {Contact} contact
 * @property {Hours} [hours]
 * @property {LocalSeo} [localSeo]
 * @property {Theme} [theme]
 * @property {Features} [features]
 * @property {SocialLink[]} [social]
 * @property {Navigation} navigation
 * @property {Seo} seo
 * @property {Credits} [credits]
 */

export {};