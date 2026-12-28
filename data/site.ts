/**
 * Single source of truth for business facts.
 * `null` = not supplied yet; the UI hides it. "CONFIRM" comments mark open client questions.
 */
export const site = {
  name: "Freshly Milled",
  endorsement: "by Pala Spice Company",
  initiative: "A Pala Spice Company initiative",
  description: "An initiative by Pala Spice Company, bringing customers rich, aromatic spices.",
  url: "https://freshlymilled.in",
  /** Set to "/brand/logo.svg" once the original vector is supplied. */
  logo: null as string | null,
  /** Transparent cutouts for the hero, e.g. [{ src: "/brand/cutouts/coriander.webp", alt: "Coriander powder pouch", width: 640, height: 900 }]. */
  heroPouches: [] as { src: string; alt: string; width: number; height: number }[],
  /** Kashmiri chilli pouch cutout for the home feature. */
  chilliPouch: null as { src: string; alt: string; width: number; height: number } | null,
  /** Real customer reviews only, used with permission. */
  reviews: [] as { name: string; text: string }[],
  phone: { display: "+91 77360 08777", tel: "+917736008777" },
  whatsapp: "917736008777", // CONFIRM: number is active on WhatsApp
  secondPhone: null as { display: string; tel: string } | null, // CONFIRM: +91 90081 71716 (Google Maps only)
  email: null as string | null, // CONFIRM
  fssai: null as string | null, // CONFIRM
  gstin: null as string | null, // CONFIRM
  address: {
    street: "Chethimattom",
    locality: "Pala",
    district: "Kottayam district",
    region: "Kerala",
    postalCode: "686575",
    plusCode: "PM6V+R6G, Pala",
  },
  geo: { lat: 9.7120121, lng: 76.6929965 },
  hours: { label: "Monday to Saturday, 9 AM to 8 PM", closed: "Sunday closed", openDays: [1, 2, 3, 4, 5, 6], open: 9, close: 20 },
  google: { rating: 4.8, count: 44, checked: "2026-12-28" },
  social: {
    instagram: "https://www.instagram.com/freshlymilledspice/",
    facebook: "https://www.facebook.com/freshlymilledpala/",
  },
  // CONFIRM: Edapally, Kochi outlet (Mather Nagar, opp. Metro Pillar 332). Not shown until confirmed.
  outlets: [] as { name: string; address: string }[],
} as const;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

export const googleListingUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Freshly Milled Chethimattom Pala")}`;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** The brand's own Malayalam lines. Do not edit the wording. */
export const lines = {
  range: { ml: "കലർപ്പില്ലാതെ കയ്യിലേക്ക്!", en: "Unadulterated, into your hands" },
  coriander: { ml: "എന്റെ കിച്ചനിൽ ഇനി എന്നും Freshly Milled", en: "Always Freshly Milled in my kitchen" },
  health: { ml: "നല്ല ആരോഗ്യത്തിനായി നല്ലത് തിരഞ്ഞെടുക്കാം", en: "Choose good things for good health" },
  kashmiri: { ml: "ചുവന്നതു മാത്രമല്ല കാശ്മീരി!", en: "Kashmiri is more than just red" },
  honey: { ml: "മധുരമുള്ളതെല്ലാം തേനല്ല!", en: "Not everything sweet is honey" },
  matta: { ml: "നല്ലോണമുണ്ണാൻ അരിയും നല്ലതാകണം", en: "To eat well, the rice must be good too" },
} as const;

export const nav = [
  { href: "/our-mill", label: "Our Mill" },
  { href: "/recipes", label: "Recipes" },
  { href: "/bulk-orders", label: "Bulk Orders" },
  { href: "/contact", label: "Contact" },
] as const;

export const policies = [
  { href: "/faq", label: "FAQ" },
  { href: "/shipping-returns", label: "Shipping & returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
