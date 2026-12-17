/**
 * Single source of truth for company and contact details.
 * Everything marked PLACEHOLDER must be replaced before launch.
 */
export const siteConfig = {
  name: "EMS Solutions India",
  shortName: "EMS Solutions",
  /** Brand logo for the dark site (transparent, light lettering). Set to null to use the text wordmark. */
  logo: { src: "/brand/logo-on-dark.webp", srcLight: "/brand/logo-on-light.webp", width: 850, height: 240 } as {
    src: string;
    /** Version for the light theme (dark lettering). */
    srcLight?: string;
    width: number;
    height: number;
  } | null,
  /** Year the company was founded, e.g. "2012". Leave empty to hide "Since …" in the hero. */
  foundedYear: "",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // PLACEHOLDER via env

  phone: {
    display: "+91 98945 79904",
    tel: "+919894579904",
  },
  whatsapp: {
    number: "919894579904",
    message: "Hi EMS Solutions India, I'd like a quote",
    /** Name shown in the WhatsApp greeting ("Hi, I'm …"). Leave empty for "Hi there!". */
    agentName: "",
  },
  /** Public email shown on the site. Form submissions are emailed here by the Cloudflare Worker (cloudflare/contact-worker). */
  email: "hello@aiemsindia.com",

  /** PLACEHOLDER: full street address. */
  address: {
    street: "2/109, MGR Street, Viswanathan Colony, Kalampalayam",
    locality: "Coimbatore",
    region: "Tamil Nadu",
    postalCode: "641010",
    country: "IN",
    countryName: "India",
  },
  /** Cities we serve, shown in the footer. Coimbatore is the head office. */
  locations: ["Kochi", "Coimbatore", "Bangalore", "Chennai", "Mumbai"],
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
    { name: "PCB Design", full: "PCB Design", href: "/pcb-design" },
    { name: "PCB Fabrication", full: "PCB Fabrication", href: "/pcb-fabrication" },
    { name: "PCB Assembly", full: "Electronics Manufacturing Services", href: "/pcb-assembly" },
    { name: "Component Sourcing", full: "Electronic Component Sourcing", href: "/component-sourcing" },
    { name: "ESD Products", full: "ESD Products", href: "/esd-products" },
    { name: "Industrial Consumables", full: "Industrial Consumables", href: "/industrial-consumables" },
  ],

  /**
   * Certifications shown on the site. Make sure every entry is current before publishing.
   * `logo` is a file in /public/certs. Replace the IATF seal with the official mark from your
   * certification body when you have it (the supplied image was a watermarked stock preview).
   */
  certifications: [
    {
      code: "ISO 9001:2015",
      title: "Quality Management System",
      scope: "Quality management",
      text: "The international standard for quality management: consistent processes, documented controls and continual improvement.",
      logo: "/certs/iso-9001-2015.webp",
    },
    {
      code: "IATF 16949:2016",
      title: "Automotive Quality Management",
      scope: "Automotive quality",
      text: "Quality requirements for the automotive supply chain, focused on defect prevention and reduced variation.",
      logo: "/certs/iatf-16949-2016.svg",
    },
    {
      code: "ISO 13485",
      title: "Medical Devices Quality Management",
      scope: "Medical devices",
      text: "Quality management requirements for the design and manufacture of medical devices, with the traceability the sector needs.",
      logo: "/certs/iso-13485.webp",
    },
    {
      code: "AS9100D",
      title: "Aerospace Quality Management",
      scope: "Aerospace quality",
      text: "Quality management requirements for the aviation, space and defence industries.",
      logo: "/certs/as9100d.webp",
    },
    {
      code: "IPC-A-610",
      title: "Acceptability of Electronic Assemblies",
      scope: "Electronic assembly workmanship",
      text: "The industry standard for workmanship and acceptance criteria of soldered electronic assemblies.",
      logo: "/certs/ipc-a-610.webp",
    },
    {
      code: "ISO 27001",
      title: "Information Security Management",
      scope: "Information security",
      text: "A framework for managing and protecting sensitive information, such as your design files and data.",
      logo: "/certs/iso-27001.webp",
    },
  ],

  /** Years of industry experience, shown in the stats band. */
  experienceYears: 5,

  /** Cities where the main customers are. Coordinates place the dots on the reach map. */
  cities: [
    { name: "Coimbatore", lat: 11.0168, lng: 76.9558, hq: true },
    { name: "Chennai", lat: 13.0827, lng: 80.2707 },
    { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
    { name: "Kochi", lat: 9.9312, lng: 76.2673 },
    { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  ],

  /**
   * Content switches. Sections whose content is still a placeholder stay hidden on the live
   * site until real content is added (placeholder text makes the site look unfinished).
   */
  show: {
    testimonials: false, // turn on after adding real client reviews in Testimonials.tsx
    stats: true, // real figures only (see NumbersBand.tsx)
  },

  /** Max upload size for Gerber/BOM attachments (see README: Vercel request body limit). */
  /** Largest attachment accepted (client requirement). The Worker attaches files up to 3 MB and links larger ones. */
  uploadMaxMB: 15,
} as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
  siteConfig.whatsapp.message,
)}`;

const isPlaceholder = (v: string) => !v || v.includes("[") || v.includes("example.com");

/** Address for display; placeholder parts are left out until filled in. */
export const fullAddress = [
  isPlaceholder(siteConfig.address.street) ? "" : siteConfig.address.street,
  siteConfig.address.locality,
  [siteConfig.address.region, isPlaceholder(siteConfig.address.postalCode) ? "" : siteConfig.address.postalCode]
    .filter(Boolean)
    .join(" "),
  siteConfig.address.countryName,
]
  .filter(Boolean)
  .join(", ");

/** Public email, or null while it is still the placeholder (so it is not shown). */
export const publicEmail: string | null = isPlaceholder(siteConfig.email) ? null : siteConfig.email;
