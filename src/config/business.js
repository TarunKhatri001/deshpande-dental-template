/**
 * Business configuration — Deshpande Dental Care & Implant Centre.
 *
 * This is the ONE file edited per cloned business project (along with
 * replacing assets/favicon and editing src/data/websiteData.json content).
 *
 * Editable SEO copy (default title/description/keywords and per-page SEO)
 * stays in src/data/websiteData.json. Infrastructure-level SEO values
 * (siteUrl, siteName, ogImage, ogImageAlt) and local-business structured
 * data live here.
 *
 * @type {import('./business.types').BusinessConfig}
 */
const businessConfig = {
  id: "deshpande-dental",

  identity: {
    name: "Deshpande Dental Care",
    nameSuffix: "& Implant Centre",
    locationLabel: "Solapur Clinic",
    city: "Solapur",
    foundedYear: 2014,
    footerTagline:
      "We combine cutting-edge technology with personalized attention to give you the smile you deserve.",
    locale: "en_IN",
    copyright: {
      holder: "Deshpande Dental Care & Implant Centre",
      year: 2025,
    },
  },

  branding: {
    logo: {
      src: "/assets/uploads/logo.webp",
      alt: "Deshpande Dental Care Logo",
    },
    logoMonochrome: {
      src: "/assets/uploads/logo-bw.png",
      alt: "Deshpande Dental Care Logo",
    },
  },

  contact: {
    phone: {
      display: "+91 89997 30030",
      tel: "+918999730030",
    },
    whatsapp: "918999730030",
  },

  hours: {
    display: "10am-8pm",
    opens: "10:00",
    closes: "20:00",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
  },

  localSeo: {
    schemaType: "Dentist",
    priceRange: "₹₹",
    address: {
      streetAddress: "131, Siddheshwar Peth, Civil Chowk",
      addressLocality: "Solapur",
      postalCode: "413003",
      addressCountry: "IN",
    },
    geo: {
      latitude: "17.6599",
      longitude: "75.9064",
    },
  },

  theme: {
    colors: {
      primary: "#00B7FF",
      secondary: "#11CAB7",
      ink: "#08303E",
      inkHeading: "#082F3E",
      inkDark: "#02161e",
      accent: "#1D7A8C",
      highlight: "#ffd166",
    },
  },

  social: [
    {
      platform: "instagram",
      url: "https://www.instagram.com/dr.deshpandedental/",
    },
    {
      platform: "facebook",
      url: "https://www.facebook.com/deshpandedental",
    },
    {
      // URL is derived from contact.whatsapp at render time.
      platform: "whatsapp",
    },
  ],

  navigation: {
    header: [
      { name: "About Us", href: "/about-us" },
      { name: "Services", href: "/services" },
      { name: "Cases", href: "/cases" },
      { name: "Gallery", href: "/gallery" },
      { name: "Journals", href: "/journals" },
      { name: "Blog", href: "/blog" },
    ],
    footer: [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about-us" },
      { name: "Doctors", href: "/about-us#about-doctors" },
      { name: "Services", href: "/services" },
      { name: "Machines", href: "/#machines" },
      { name: "Cases", href: "/cases" },
      { name: "Gallery", href: "/gallery" },
      { name: "Contact", href: "https://wa.me/918999730030" },
      { name: "Journals", href: "/journals" },
      { name: "Blog", href: "/blog" },
    ],
  },

  seo: {
    siteUrl: "https://www.deshpandedental.com/",
    siteName: "Deshpande Dental Care",
    ogImage: "/assets/uploads/logo-og.jpg",
    ogImageAlt: "Deshpande Dental Care Clinic Solapur",
  },

  credits: {
    label: "Krilog Technologies Pvt. Ltd.",
    url: "https://krilog.com",
  },
};

export default businessConfig;