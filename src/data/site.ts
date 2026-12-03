const siteUrl = import.meta.env.PUBLIC_SITE_URL ?? "https://ss-engineering.pages.dev";

const requestedDataMode = (
  import.meta.env.PUBLIC_DATA_MODE ?? "production"
).toLowerCase();
export const isPreviewMode =
  requestedDataMode === "preview" || requestedDataMode === "demo";

interface SiteAddress {
  line1: string;
  line2: string;
  full: string;
  facility: string;
  city: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
}

interface SiteDetails {
  description: string;
  address: SiteAddress;
  gstin: string;
  phones: { display: string; tel: string }[];
  email: string;
  hours: string;
  whatsapp: { number: string; display: string };
  mapUrl: string;
}

const clientDetails: SiteDetails = {
  description:
    "Small-batch precision machining and custom fabrication of electrical, mechanical, surgical and rail spare parts, built to drawing from our Howrah workshop.",
  address: {
    line1: "Vill-Sadatpur, PO-Bargachia",
    line2: "Dist-Howrah, West Bengal - 711404",
    full: "Vill-Sadatpur, PO-Bargachia, Dist-Howrah, West Bengal - 711404",
    facility: "Sadatpur",
    city: "Howrah",
    locality: "Bargachia",
    region: "West Bengal",
    postalCode: "711404",
    country: "IN",
  },
  gstin: "19CMSPP2682M1ZZ",
  phones: [
    { display: "+91 96096 44913", tel: "+919609644913" },
    { display: "+91 96472 88953", tel: "+919647288953" },
  ],
  email: "info@ssengineeringworks.in",
  hours: "Monday – Saturday · 8:00 AM – 7:00 PM IST",
  whatsapp: {
    number: "919609644913",
    display: "+91 96096 44913",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Sadatpur+Bargachia+Howrah+West+Bengal+711404",
};

const previewDetails: SiteDetails = {
  description:
    "Demo profile for preview builds. Small-batch precision machining and custom fabrication of electrical, mechanical, surgical and rail spare parts.",
  address: {
    line1: "Plot 12, Demo Industrial Estate",
    line2: "Demo City, Demo State - 000000",
    full: "Plot 12, Demo Industrial Estate, Demo City, Demo State - 000000",
    facility: "Demo Works",
    city: "Demo City",
    locality: "Demo City",
    region: "Demo State",
    postalCode: "000000",
    country: "IN",
  },
  gstin: "22AAAAA0000A1Z5",
  phones: [
    { display: "+91 90000 00001", tel: "+919000000001" },
    { display: "+91 90000 00002", tel: "+919000000002" },
  ],
  email: "demo@example.com",
  hours: "Monday – Friday · 9:00 AM – 5:00 PM IST",
  whatsapp: {
    number: "919000000001",
    display: "+91 90000 00001",
  },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Demo+Industrial+Estate",
};

const details = isPreviewMode ? previewDetails : clientDetails;

export const site = {
  name: "SS Engineering Works",
  shortName: "SS",
  tagline: "Manufacturer of Electrical, Mechanical, Surgical & Rail Spare Parts",
  ...details,
  url: siteUrl,
} as const;

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const quoteMessage =
  "Hello SS Engineering Works, I am sharing a drawing for a manufacturing quote.";

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type CategorySlug = "electrical" | "mechanical" | "surgical" | "rail";

export interface Category {
  slug: CategorySlug;
  name: string;
  title: string;
  icon: string;
  blurb: string;
  heroLine: string;
}

export const categories: Category[] = [
  {
    slug: "electrical",
    name: "Electrical",
    title: "Electrical Spare Parts",
    icon: "lucide:bolt",
    blurb: "Precision brass terminals, switchgear components and conductive connectors.",
    heroLine:
      "Turned and machined components for switchgear, panels and distribution assemblies.",
  },
  {
    slug: "mechanical",
    name: "Mechanical",
    title: "Mechanical Spare Parts",
    icon: "lucide:cog",
    blurb: "Turned shafts, custom pins, bushings and general industrial hardware.",
    heroLine:
      "Shafts, bushings and custom hardware turned to closed workshop tolerances.",
  },
  {
    slug: "surgical",
    name: "Surgical",
    title: "Surgical Spare Parts",
    icon: "lucide:stethoscope",
    blurb: "Stainless instrument fittings, adapters and precision medical components.",
    heroLine:
      "Stainless fittings and instrument components finished for medical devices.",
  },
  {
    slug: "rail",
    name: "Rail Spare Parts",
    title: "Rail Spare Parts",
    icon: "lucide:train-front",
    blurb:
      "Bronze bushings, brake beam fittings and carriage hardware for rolling stock.",
    heroLine:
      "Wear-resistant bushings and fittings for rolling stock and carriage assemblies.",
  },
];

export const categoryBySlug = (slug: string) =>
  categories.find((category) => category.slug === slug);

export const machines = [
  { name: "Lathe Machine", icon: "lucide:disc-3" },
  { name: "Milling Machine", icon: "lucide:settings-2" },
  { name: "Drill Press", icon: "lucide:arrow-down-to-line" },
  { name: "Surface Grinder", icon: "lucide:layers" },
  { name: "Welding & Fabrication", icon: "lucide:flame" },
];

export const values = [
  {
    title: "Precision",
    body: "Components are machined to the customer's CAD drawings and verified dimensional requirements.",
  },
  {
    title: "Materials",
    body: "Industrial brass, phosphor bronze, stainless steel and selected engineering alloys.",
  },
  {
    title: "Turnaround",
    body: "Direct workshop communication and responsive drawing reviews over WhatsApp.",
  },
];
