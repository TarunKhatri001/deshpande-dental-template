/**
 * Lightweight build-time validation for the business configuration.
 *
 * Runs whenever the config module is imported (i.e. during `next build`),
 * failing the build fast with descriptive, property-path errors.
 *
 * Rules are intentionally pragmatic: they catch missing/mistyped values
 * without rejecting currently valid project data.
 *
 * @param {import('./business.types').BusinessConfig} config
 * @returns {void}
 * @throws {Error} When the configuration is invalid (all detected problems
 *   are reported in a single error message).
 */
export function validateBusinessConfig(config) {
  const errors = [];

  // ------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------

  const isPlainObject = (value) =>
    typeof value === "object" && value !== null && !Array.isArray(value);

  /** Resolve a nested value by dot path, e.g. "identity.name". */
  const at = (path) =>
    path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), config);

  const requireString = (path, { allowEmpty = false } = {}) => {
    const value = at(path);
    if (typeof value !== "string" || (!allowEmpty && value.trim() === "")) {
      errors.push(
        `"${path}" must be a non-empty string (got ${describe(value)}).`
      );
      return false;
    }
    return true;
  };

  const optionalString = (path) => {
    const value = at(path);
    if (value !== undefined && typeof value !== "string") {
      errors.push(`"${path}" must be a string when provided (got ${describe(value)}).`);
    }
  };

  const requireObject = (path) => {
    const value = at(path);
    if (!isPlainObject(value)) {
      errors.push(`"${path}" must be an object (got ${describe(value)}).`);
      return false;
    }
    return true;
  };

  const optionalObject = (path, check) => {
    const value = at(path);
    if (value === undefined) return;
    if (!isPlainObject(value)) {
      errors.push(`"${path}" must be an object when provided (got ${describe(value)}).`);
      return;
    }
    if (check) check();
  };

  const requireArrayOfObjects = (path, checkItem) => {
    const value = at(path);
    if (!Array.isArray(value)) {
      errors.push(`"${path}" must be an array (got ${describe(value)}).`);
      return;
    }
    value.forEach((item, index) => {
      const itemPath = `${path}[${index}]`;
      if (!isPlainObject(item)) {
        errors.push(`"${itemPath}" must be an object (got ${describe(item)}).`);
        return;
      }
      if (checkItem) checkItem(item, itemPath);
    });
  };

  const requirePublicPath = (path) => {
    const value = at(path);
    if (typeof value !== "string" || !value.startsWith("/")) {
      errors.push(
        `"${path}" must be a public asset path starting with "/" (got ${describe(value)}).`
      );
    }
  };

  const requireHttpUrl = (path) => {
    const value = at(path);
    if (typeof value !== "string" || !/^https?:\/\//.test(value)) {
      errors.push(
        `"${path}" must be an absolute http(s) URL (got ${describe(value)}).`
      );
    }
  };

  const describe = (value) => {
    if (value === undefined) return "undefined";
    if (value === null) return "null";
    if (Array.isArray(value)) return "an array";
    if (typeof value === "string") return value.trim() === "" ? "an empty string" : `the string "${value}"`;
    return typeof value;
  };

  // ------------------------------------------------------------------
  // Rules
  // ------------------------------------------------------------------

  if (!isPlainObject(config)) {
    throw new Error(
      "Invalid business config: expected an object (got " + describe(config) + ")."
    );
  }

  requireString("id");

  // identity
  if (requireObject("identity")) {
    requireString("identity.name");
    optionalString("identity.nameSuffix");
    optionalString("identity.locationLabel");
    requireString("identity.city");
    const foundedYear = at("identity.foundedYear");
    if (foundedYear !== undefined && (typeof foundedYear !== "number" || !Number.isInteger(foundedYear))) {
      errors.push(`"identity.foundedYear" must be an integer year when provided (got ${describe(foundedYear)}).`);
    }
    optionalString("identity.footerTagline");
    requireString("identity.locale");
    if (requireObject("identity.copyright")) {
      requireString("identity.copyright.holder");
      const year = at("identity.copyright.year");
      if (typeof year !== "number" || !Number.isInteger(year)) {
        errors.push(`"identity.copyright.year" must be an integer year (got ${describe(year)}).`);
      }
    }
  }

  // branding
  if (requireObject("branding")) {
    if (requireObject("branding.logo")) {
      requirePublicPath("branding.logo.src");
      requireString("branding.logo.alt");
    }
    // Required: the current footer design accesses branding.logoMonochrome.
    if (requireObject("branding.logoMonochrome")) {
      requirePublicPath("branding.logoMonochrome.src");
      requireString("branding.logoMonochrome.alt");
    }
  }

  // contact
  if (requireObject("contact")) {
    optionalObject("contact.phone", () => {
      requireString("contact.phone.display");
      requireString("contact.phone.tel");
    });
    const whatsapp = at("contact.whatsapp");
    if (whatsapp !== undefined) {
      if (typeof whatsapp !== "string" || !/^\d{6,15}$/.test(whatsapp)) {
        errors.push(
          `"contact.whatsapp" must be a string of 6-15 digits with no "+", spaces or punctuation (got ${describe(whatsapp)}).`
        );
      }
    }
    optionalString("contact.email");
  }

  // hours (optional)
  optionalObject("hours", () => {
    requireString("hours.display");
    const opens = at("hours.opens");
    const closes = at("hours.closes");
    if (typeof opens !== "string" || !/^\d{2}:\d{2}$/.test(opens)) {
      errors.push(`"hours.opens" must be a 24h "HH:MM" time (got ${describe(opens)}).`);
    }
    if (typeof closes !== "string" || !/^\d{2}:\d{2}$/.test(closes)) {
      errors.push(`"hours.closes" must be a 24h "HH:MM" time (got ${describe(closes)}).`);
    }
    const dayOfWeek = at("hours.dayOfWeek");
    if (!Array.isArray(dayOfWeek) || dayOfWeek.length === 0 || dayOfWeek.some((d) => typeof d !== "string")) {
      errors.push(`"hours.dayOfWeek" must be a non-empty array of day names (got ${describe(dayOfWeek)}).`);
    }
  });

  // social (optional)
  const social = at("social");
  if (social !== undefined) {
    requireArrayOfObjects("social", (item, itemPath) => {
      if (typeof item.platform !== "string" || item.platform.trim() === "") {
        errors.push(`"${itemPath}.platform" must be a non-empty string.`);
        return;
      }
      if (item.platform !== "whatsapp") {
        if (typeof item.url !== "string" || !/^https?:\/\//.test(item.url)) {
          errors.push(
            `"${itemPath}.url" must be an absolute http(s) URL for platform "${item.platform}" (got ${describe(item.url)}).`
          );
        }
      }
    });
  }

  // navigation
  if (requireObject("navigation")) {
    const checkNavItem = (item, itemPath) => {
      if (typeof item.name !== "string" || item.name.trim() === "") {
        errors.push(`"${itemPath}.name" must be a non-empty string.`);
      }
      if (
        typeof item.href !== "string" ||
        !(item.href.startsWith("/") || item.href.startsWith("#") || /^https?:\/\//.test(item.href))
      ) {
        errors.push(
          `"${itemPath}.href" must start with "/", "#" or be an absolute http(s) URL (got ${describe(item.href)}).`
        );
      }
    };
    requireArrayOfObjects("navigation.header", checkNavItem);
    requireArrayOfObjects("navigation.footer", checkNavItem);
  }

  // seo
  if (requireObject("seo")) {
    requireHttpUrl("seo.siteUrl");
    optionalString("seo.siteName");
    const ogImage = at("seo.ogImage");
    if (ogImage !== undefined) {
      requirePublicPath("seo.ogImage");
    }
    optionalString("seo.ogImageAlt");
  }

  // localSeo (optional)
  optionalObject("localSeo", () => {
    requireString("localSeo.schemaType");
    const priceRange = at("localSeo.priceRange");
    if (priceRange !== undefined && typeof priceRange !== "string") {
      errors.push(`"localSeo.priceRange" must be a string when provided (got ${describe(priceRange)}).`);
    }
    if (requireObject("localSeo.address")) {
      requireString("localSeo.address.streetAddress");
      requireString("localSeo.address.addressLocality");
      requireString("localSeo.address.postalCode");
      requireString("localSeo.address.addressCountry");
    }
    optionalObject("localSeo.geo", () => {
      requireString("localSeo.geo.latitude");
      requireString("localSeo.geo.longitude");
    });
  });

  // features (optional)
  optionalObject("features", () => {
    for (const key of [
      "services", "doctors", "machines", "branches", "cases", "testimonials",
      "blog", "gallery", "journals", "journey", "whatsappButton", "footerCta",
      "credits", "privacyPage", "termsPage",
    ]) {
      const flag = at("features." + key);
      if (flag !== undefined && typeof flag !== "boolean") {
        errors.push(`"features.${key}" must be a boolean when provided (got ${describe(flag)}).`);
      }
    }
  });

  // theme (optional)
  optionalObject("theme", () => {
    if (requireObject("theme.colors")) {
      for (const key of ["primary", "secondary", "ink", "inkHeading", "inkDark", "accent", "highlight"]) {
        const value = at("theme.colors." + key);
        if (typeof value !== "string" || !/^#[0-9a-fA-F]{3,8}$/.test(value)) {
          errors.push(`"theme.colors.${key}" must be a hex colour such as "#00B7FF" (got ${describe(value)}).`);
        }
      }
    }
  });

  // credits (optional)
  optionalObject("credits", () => {
    requireString("credits.label");
    requireHttpUrl("credits.url");
  });

  // ------------------------------------------------------------------
  // Result
  // ------------------------------------------------------------------

  if (errors.length > 0) {
    throw new Error(
      "Invalid business config (src/config/business.js):\n  - " + errors.join("\n  - ")
    );
  }
}