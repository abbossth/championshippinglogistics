export const SITE_CONFIG = {
  name: "Champion Shipping Logistics LLC",
  shortName: "Champion Shipping",
  tagline: "Reliable Auto Transport Across the United States",
  description:
    "Champion Shipping Logistics LLC is a licensed auto transport broker connecting customers with trusted carriers across all 50 states. Get a free quote today.",
  url: "https://www.championshippinglogistics.com",
  phone: "(619) 414-4952",
  phoneRaw: "16194144952",
  email: "info@championshippinglogistics.com",
  supportEmail: "support@championshippinglogistics.com",
  whatsapp: "+16194144952",
  contact: "Zahra Ibrahim",
  address: {
    street: "16038 3rd Pl S Unit C",
    city: "Burien",
    state: "WA",
    zip: "98148",
    country: "US",
    full: "16038 3rd Pl S Unit C, Burien, WA 98148",
  },
  hours: {
    weekdays: "Monday – Friday: 8:00 AM – 6:00 PM PST",
    saturday: "Saturday: 9:00 AM – 3:00 PM PST",
    sunday: "Sunday: Closed",
  },
  social: {
    facebook: "https://facebook.com/championshippinglogistics",
    instagram: "https://instagram.com/championshippinglogistics",
    twitter: "https://twitter.com/championshipping",
    linkedin: "https://linkedin.com/company/championshippinglogistics",
    youtube: "https://youtube.com/@championshippinglogistics",
  },
  dotNumber: "MC1583725",
  fmcsaLicense: "FMCSA Licensed Broker",
  foundedYear: 2018,
  stats: {
    vehiclesDelivered: "5,000+",
    states: "50",
    support: "24/7",
    experience: "6+",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Open Car Transport", href: "/services/open-transport" },
      { label: "Enclosed Transport", href: "/services/enclosed-transport" },
      { label: "Motorcycle Shipping", href: "/services/motorcycle-shipping" },
      { label: "Heavy Equipment", href: "/services/heavy-equipment" },
      { label: "Door-to-Door Shipping", href: "/services/door-to-door" },
      { label: "Expedited Shipping", href: "/services/expedited" },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Why Choose Us", href: "/why-choose-us" },
    { label: "FAQs", href: "/faqs" },
    { label: "Carrier Network", href: "/carrier-network" },
    { label: "Reviews", href: "/reviews" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Open Car Transport", href: "/services/open-transport" },
    { label: "Enclosed Transport", href: "/services/enclosed-transport" },
    { label: "Motorcycle Shipping", href: "/services/motorcycle-shipping" },
    { label: "Heavy Equipment", href: "/services/heavy-equipment" },
    { label: "Door-to-Door Shipping", href: "/services/door-to-door" },
    { label: "Expedited Shipping", href: "/services/expedited" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "SMS Terms", href: "/sms-terms" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
} as const;

export const TRANSPORT_TYPES = [
  { value: "open", label: "Open Transport (Standard)" },
  { value: "enclosed", label: "Enclosed Transport (Premium)" },
  { value: "expedited", label: "Expedited Transport" },
] as const;

export const RUNNING_CONDITIONS = [
  { value: "running", label: "Yes, vehicle runs and drives" },
  { value: "non-running", label: "No, vehicle does not run" },
  { value: "partial", label: "Partially runs (needs assistance)" },
] as const;
