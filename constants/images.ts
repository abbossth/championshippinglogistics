// All images sourced from Unsplash (free to use, no attribution required under Unsplash License)
// Using Next.js Image for automatic WebP/AVIF conversion, lazy loading, and size optimization

const UNS = "https://images.unsplash.com";

export const IMAGES = {
  // ─── Hero / Above-the-fold ────────────────────────────────────────────
  heroBg: `${UNS}/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=80`,
  heroTruck: `${UNS}/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80`,
  heroHighway: `${UNS}/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1920&q=80`,

  // ─── About page ───────────────────────────────────────────────────────
  aboutTeam: `${UNS}/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80`,
  aboutOffice: `${UNS}/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80`,
  aboutLogistics: `${UNS}/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80`,

  // ─── Services ─────────────────────────────────────────────────────────
  services: {
    openTransport: `${UNS}/photo-1566378246598-5b11a0d486cc?auto=format&fit=crop&w=1200&q=80`,
    enclosedTransport: `${UNS}/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80`,
    motorcycleShipping: `${UNS}/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80`,
    heavyEquipment: `${UNS}/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80`,
    doorToDoor: `${UNS}/photo-1449965408869-eaa3f722e428?auto=format&fit=crop&w=1200&q=80`,
    expedited: `${UNS}/photo-1530973428-5bf2db2e4d71?auto=format&fit=crop&w=1200&q=80`,
  },

  // ─── Blog post thumbnails ──────────────────────────────────────────────
  blog: {
    carShippingCost: `${UNS}/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=75`,
    brokerVsCarrier: `${UNS}/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=75`,
    prepareCar: `${UNS}/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=75`,
    openVsEnclosed: `${UNS}/photo-1566378246598-5b11a0d486cc?auto=format&fit=crop&w=800&q=75`,
    movingState: `${UNS}/photo-1528323273322-d81458248d40?auto=format&fit=crop&w=800&q=75`,
    militaryPCS: `${UNS}/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=800&q=75`,
    default: `${UNS}/photo-1449965408869-eaa3f722e428?auto=format&fit=crop&w=800&q=75`,
  },

  // ─── Testimonial avatars ───────────────────────────────────────────────
  avatars: {
    male1: `${UNS}/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=70`,
    female1: `${UNS}/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=70`,
    male2: `${UNS}/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=70`,
    female2: `${UNS}/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=70`,
    male3: `${UNS}/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=80&h=80&q=70`,
    female3: `${UNS}/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&h=80&q=70`,
    male4: `${UNS}/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=70`,
    female4: `${UNS}/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&h=80&q=70`,
    male5: `${UNS}/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=70`,
    female5: `${UNS}/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=80&h=80&q=70`,
  },

  // ─── How It Works / Process ────────────────────────────────────────────
  process: `${UNS}/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80`,
  handshake: `${UNS}/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80`,

  // ─── Stats / CTA ──────────────────────────────────────────────────────
  statsBg: `${UNS}/photo-1473445730015-841f29a9490b?auto=format&fit=crop&w=1920&q=70`,
  truckHighway: `${UNS}/photo-1530973428-5bf2db2e4d71?auto=format&fit=crop&w=1920&q=80`,
} as const;

// Blog slug → image mapping
export const BLOG_IMAGES: Record<string, string> = {
  "how-much-does-it-cost-to-ship-a-car": IMAGES.blog.carShippingCost,
  "broker-vs-carrier-auto-transport": IMAGES.blog.brokerVsCarrier,
  "how-to-prepare-your-car-for-shipping": IMAGES.blog.prepareCar,
  "open-vs-enclosed-auto-transport": IMAGES.blog.openVsEnclosed,
  "moving-to-another-state-ship-your-car": IMAGES.blog.movingState,
  "military-pcs-auto-transport-guide": IMAGES.blog.militaryPCS,
};
