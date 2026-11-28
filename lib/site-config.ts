/**
 * Single source of truth for company and contact details.
 * Everything marked PLACEHOLDER must be replaced before launch.
 */
export const siteConfig = {
  name: "EMS Solutions India",
  shortName: "EMS Solutions",
  /** Set to an image path (e.g. "/logo.svg") to swap the wordmark for a logo. */
  logo: null as string | null,
  /** PLACEHOLDER: year the company was founded. */
  foundedYear: "[YEAR]",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // PLACEHOLDER via env

  phone: {
    display: "+91 98945 79904",
    tel: "+919894579904",
  },
  whatsapp: {
    number: "919894579904",
    message: "Hi EMS Solutions India, I'd like a quote",
  },
  /** PLACEHOLDER: public email shown on the site (form submissions go to CONTACT_TO_EMAIL). */
  email: "info@example.com",

  /** PLACEHOLDER: full street address. */
  address: {
    street: "[Street address]",
    locality: "Coimbatore",
    region: "Tamil Nadu",
    postalCode: "[641XXX]",
    country: "IN",
    countryName: "India",
  },
  /** PLACEHOLDER: exact coordinates of the facility (currently central Coimbatore). */
  geo: { lat: 11.0168, lng: 76.9558 },

  /** PLACEHOLDER: social profile URLs. Empty strings are hidden. */
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    youtube: "",
  },

  businesses: [
    { name: "PCB Assembly", full: "Electronics Manufacturing Services", href: "/pcb-assembly" },
    { name: "Components", full: "Electronic Components Wholesale", href: "/components" },
    { name: "ESD Products", full: "ESD Products", href: "/esd-products" },
  ],

  /** Max upload size for Gerber/BOM attachments (see README: Vercel request body limit). */
  uploadMaxMB: 10,
} as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
  siteConfig.whatsapp.message,
)}`;

export const fullAddress = [
  siteConfig.address.street,
  siteConfig.address.locality,
  `${siteConfig.address.region} ${siteConfig.address.postalCode}`,
  siteConfig.address.countryName,
].join(", ");
