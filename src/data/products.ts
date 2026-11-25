import type { CategorySlug } from "./site";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  ref: string;
  shortDesc: string;
  description: string;
  image: ProductImage;
  gallery: ProductImage[];
  specs: ProductSpec[];
  applications: string[];
  materials: string[];
  moq: string;
  leadTime: string;
  featured: boolean;
  tags: string[];
}

const parts = "/images/parts";

const standardSpecs = (
  material: string,
  size: string,
  finish: string,
): ProductSpec[] => [
  { label: "Material", value: material },
  { label: "Size / thread", value: size },
  { label: "Tolerance", value: "As per customer drawing" },
  { label: "Finish", value: finish },
  { label: "Standard", value: "Manufactured to customer CAD / PDF drawing" },
  { label: "MOQ", value: "Micro-batch and sample runs accepted" },
  { label: "Lead time", value: "Confirmed after drawing review" },
];

const images = {
  heroBushing: {
    src: `${parts}/hero-bushing.jpg`,
    alt: "Precision turned steel bushing on a clean workshop surface",
  },
  brassStud: {
    src: `${parts}/brass-terminal-stud.jpg`,
    alt: "Turned brass terminal stud with polished threading",
  },
  brassAlt: {
    src: `${parts}/brass-terminal-stud-alt.jpg`,
    alt: "Knurled brass terminal stud with a precision threaded shank",
  },
  brassThread: {
    src: `${parts}/brass-stud-thread.jpg`,
    alt: "Close-up of precision thread pitch on a brass stud",
  },
  brassEnd: {
    src: `${parts}/brass-stud-end.jpg`,
    alt: "Axial view of a brass terminal with a machined end face",
  },
  brassPlating: {
    src: `${parts}/brass-stud-plating.jpg`,
    alt: "Brass and plated terminal studs side by side",
  },
  brassInspection: {
    src: `${parts}/brass-stud-inspection.jpg`,
    alt: "Micrometer inspection of a turned brass component",
  },
  switchgear: {
    src: `${parts}/switchgear-contact-terminal.jpg`,
    alt: "Machined copper-brass switchgear contact terminal",
  },
  switchgearAlt: {
    src: `${parts}/switchgear-contact-terminal-alt.jpg`,
    alt: "Silver-plated copper switchgear contact terminal",
  },
  switchgearLug: {
    src: `${parts}/switchgear-terminal-lug.jpg`,
    alt: "Precision machined terminal lug on a neutral surface",
  },
  spline: {
    src: `${parts}/spline-shaft.jpg`,
    alt: "Hardened steel spline shaft with machined grooves",
  },
  splineAlt: {
    src: `${parts}/spline-shaft-alt.jpg`,
    alt: "Spline shaft with keyways resting on an inspection surface",
  },
  splineMobile: {
    src: `${parts}/spline-shaft-mobile.jpg`,
    alt: "Helical spline shaft resting on a machine bed",
  },
  flangedBushing: {
    src: `${parts}/flanged-sleeve-bushing.jpg`,
    alt: "Flanged sleeve bushing with a smooth machined bore",
  },
  bushingAlt: {
    src: `${parts}/sleeve-bushing-alt.jpg`,
    alt: "Turned alloy bushing with a polished interior bore",
  },
  cannula: {
    src: `${parts}/surgical-cannula-adapter.jpg`,
    alt: "Stainless steel surgical cannula adapter fitting",
  },
  cannulaHome: {
    src: `${parts}/surgical-cannula-adapter-home.jpg`,
    alt: "Polished stainless cannula adapter on a clinical work surface",
  },
  trocar: {
    src: `${parts}/trocar-cannula-fitting.jpg`,
    alt: "Stainless trocar cannula fitting with a bevel edge",
  },
  bronze: {
    src: `${parts}/phosphor-bronze-bushing.jpg`,
    alt: "Flanged phosphor bronze bushing for rail applications",
  },
  bronzeAlt: {
    src: `${parts}/phosphor-bronze-bushing-alt.jpg`,
    alt: "Grooved phosphor bronze bushing in the workshop",
  },
  bronzeHome: {
    src: `${parts}/phosphor-bronze-bushing-home.jpg`,
    alt: "Large threaded phosphor bronze bushing on a machine bed",
  },
  brakePin: {
    src: `${parts}/brake-beam-pivot-pin.jpg`,
    alt: "Turned steel brake beam pivot pin with a stepped profile",
  },
};

export const products: Product[] = [
  {
    slug: "brass-terminal-stud",
    name: "Brass Terminal Stud",
    category: "electrical",
    ref: "REF-ELE-101",
    shortDesc:
      "High-conductivity turned brass stud for electrical switchgear assemblies.",
    description:
      "Turned from free-cutting brass with clean threads and a chamfered end face, this stud is produced to drawing for switchgear and panel assemblies.",
    image: images.brassAlt,
    gallery: [images.brassAlt, images.brassThread, images.brassInspection],
    specs: standardSpecs(
      "Free-cutting brass (IS 319 / CW614N)",
      "M8 × 45 mm, custom pitches on request",
      "Natural brass or electro-tin plated",
    ),
    applications: [
      "Electrical switchgear distribution panels",
      "Transformer terminal connections",
      "Industrial control gear assemblies",
    ],
    materials: ["Free-cutting brass", "Electro-tin plated brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["terminal", "brass", "switchgear", "turned"],
  },
  {
    slug: "switchgear-contact-terminal",
    name: "Switchgear Contact Terminal",
    category: "electrical",
    ref: "REF-ELE-104",
    shortDesc:
      "Precision machined copper-brass contact lug for distribution panels.",
    description:
      "A machined contact terminal for panel boards and distribution equipment, produced with clean through-holes and accurately faced contact surfaces.",
    image: images.switchgearAlt,
    gallery: [images.switchgearAlt, images.switchgear, images.switchgearLug],
    specs: standardSpecs(
      "Copper-brass alloy",
      "As per customer drawing",
      "Natural or plated finish",
    ),
    applications: [
      "Distribution boards",
      "Control panels",
      "Busbar connection points",
    ],
    materials: ["Copper-brass alloy"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["terminal", "contact", "copper", "panel"],
  },
  {
    slug: "copper-terminal-lug",
    name: "Copper Terminal Lug",
    category: "electrical",
    ref: "REF-ELE-107",
    shortDesc:
      "Machined copper lug for secure cable and busbar terminations.",
    description:
      "A machined copper lug produced to drawing with clean bore and contact faces for reliable electrical joints in panels and distribution equipment.",
    image: images.switchgearLug,
    gallery: [images.switchgearLug, images.switchgear, images.brassPlating],
    specs: standardSpecs(
      "Electrolytic copper",
      "Bore and stud size to drawing",
      "Tinned or natural copper",
    ),
    applications: ["Cable terminations", "Busbar connections", "Panel wiring"],
    materials: ["Electrolytic copper"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["lug", "copper", "termination", "electrical"],
  },
  {
    slug: "earthing-clamp",
    name: "Earthing Clamp",
    category: "electrical",
    ref: "REF-ELE-112",
    shortDesc:
      "Machined clamp component for earthing and bonding connections.",
    description:
      "A compact earthing clamp component machined to drawing, with clean mating faces and a precise bore for dependable bonding connections.",
    image: images.brassEnd,
    gallery: [images.brassEnd, images.brassStud, images.brassPlating],
    specs: standardSpecs(
      "Brass or customer-specified alloy",
      "As per drawing",
      "Natural or plated",
    ),
    applications: ["Earthing bonding", "Panel grounding", "Equipment frames"],
    materials: ["Brass", "Copper alloy"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["earthing", "clamp", "bonding", "brass"],
  },
  {
    slug: "din-rail-bracket",
    name: "DIN Rail Bracket",
    category: "electrical",
    ref: "REF-ELE-118",
    shortDesc:
      "Precision bracket for mounting components inside control panels.",
    description:
      "A formed and machined bracket for DIN rail mounting, produced to drawing with accurate holes and clean edges for panel assembly.",
    image: images.switchgear,
    gallery: [images.switchgear, images.switchgearLug, images.brassEnd],
    specs: standardSpecs(
      "Mild steel, brass or stainless steel",
      "As per drawing",
      "Zinc plated, natural or painted",
    ),
    applications: [
      "Control panel mounting",
      "DIN rail assemblies",
      "Equipment enclosures",
    ],
    materials: ["Mild steel", "Brass", "Stainless steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["bracket", "din rail", "panel", "mounting"],
  },
  {
    slug: "cnc-turned-shaft",
    name: "CNC Turned Shaft",
    category: "mechanical",
    ref: "REF-MEC-201",
    shortDesc:
      "Precision turned shaft for mechanical drive and transmission assemblies.",
    description:
      "A turned shaft with stepped diameters and machined grooves, produced to drawing for drive and transmission assemblies in general machinery.",
    image: images.splineMobile,
    gallery: [images.splineMobile, images.spline, images.splineAlt],
    specs: standardSpecs(
      "Carbon steel / EN series alloy steel",
      "Diameter and length to drawing",
      "As machined or protective coating",
    ),
    applications: [
      "Mechanical drive assemblies",
      "Transmission components",
      "General machinery",
    ],
    materials: ["Carbon steel", "Alloy steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["shaft", "turned", "drive", "cnc"],
  },
  {
    slug: "flanged-sleeve-bushing",
    name: "Flanged Sleeve Bushing",
    category: "mechanical",
    ref: "REF-MEC-205",
    shortDesc:
      "Smooth-bore alloy bushing turned to close workshop tolerances.",
    description:
      "A flanged sleeve bushing with a finely turned bore and flat locating face, manufactured to drawing for rotating and sliding applications.",
    image: images.flangedBushing,
    gallery: [images.flangedBushing, images.bushingAlt, images.heroBushing],
    specs: standardSpecs(
      "Bronze, brass or bearing alloy",
      "Bore and flange to drawing",
      "As machined, oil grooves optional",
    ),
    applications: [
      "Rotating shafts",
      "Sliding bearings",
      "Wear parts for machinery",
    ],
    materials: ["Phosphor bronze", "Brass", "Bearing alloy"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["bushing", "flanged", "sleeve", "bearing"],
  },
  {
    slug: "hardened-spline-shaft",
    name: "Hardened Spline Shaft",
    category: "mechanical",
    ref: "REF-MEC-209",
    shortDesc:
      "Turned and grooved shaft with splines for mechanical drive applications.",
    description:
      "A splined shaft machined to drawing, with precise groove spacing and clean chamfers for reliable engagement in drive assemblies.",
    image: images.spline,
    gallery: [images.spline, images.splineAlt, images.splineMobile],
    specs: standardSpecs(
      "Hardened alloy steel",
      "Spline profile and length to drawing",
      "As machined or protective finish",
    ),
    applications: [
      "Drive couplings",
      "Gearbox assemblies",
      "Power transmission",
    ],
    materials: ["Hardened alloy steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["spline", "shaft", "hardened", "drive"],
  },
  {
    slug: "machined-bushes",
    name: "Machined Bushes",
    category: "mechanical",
    ref: "REF-MEC-214",
    shortDesc:
      "Custom bushes turned for alignment, spacing and wear resistance.",
    description:
      "Bushes machined to drawing in bronze, brass or steel, with controlled bores and faces for accurate fit in machine assemblies.",
    image: images.bushingAlt,
    gallery: [images.bushingAlt, images.flangedBushing, images.heroBushing],
    specs: standardSpecs(
      "Bronze, brass, mild or alloy steel",
      "Bore, length and flange to drawing",
      "As machined or plated",
    ),
    applications: ["Shaft alignment", "Wear protection", "Machine assembly"],
    materials: ["Bronze", "Brass", "Mild steel", "Alloy steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["bush", "machined", "wear", "spacer"],
  },
  {
    slug: "custom-fasteners",
    name: "Custom Fasteners",
    category: "mechanical",
    ref: "REF-MEC-220",
    shortDesc:
      "Turned fasteners and special pins made to customer drawings.",
    description:
      "Special fasteners, pins and threaded parts turned to drawing, including non-standard heads, shoulders and thread lengths.",
    image: images.brassThread,
    gallery: [images.brassThread, images.brassStud, images.brassEnd],
    specs: standardSpecs(
      "Brass, steel or stainless steel",
      "Thread and length to drawing",
      "Natural, zinc plated or tinned",
    ),
    applications: [
      "Special machine assemblies",
      "Fixtures and jigs",
      "Equipment repair",
    ],
    materials: ["Brass", "Mild steel", "Stainless steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["fastener", "pin", "threaded", "custom"],
  },
  {
    slug: "surgical-cannula-adapter",
    name: "Surgical Cannula Adapter",
    category: "surgical",
    ref: "REF-SUR-301",
    shortDesc:
      "Stainless steel fitting machined with smooth bores for medical devices.",
    description:
      "A stainless cannula adapter turned with a smooth internal bore and clean external profile for medical device assemblies.",
    image: images.cannulaHome,
    gallery: [images.cannulaHome, images.cannula, images.trocar],
    specs: standardSpecs(
      "Medical-grade stainless steel",
      "Bore and fit to drawing",
      "Satin or polished finish on request",
    ),
    applications: [
      "Surgical instrument assemblies",
      "Cannula connections",
      "Medical device components",
    ],
    materials: ["Stainless steel 304 / 316"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["surgical", "cannula", "adapter", "stainless"],
  },
  {
    slug: "trocar-cannula-fitting",
    name: "Trocar Cannula Fitting",
    category: "surgical",
    ref: "REF-SUR-304",
    shortDesc:
      "High-finish stainless tube fitting with burr-free edges.",
    description:
      "A stainless tube fitting machined with a bevel edge and deburred bore, intended for trocar and cannula assemblies.",
    image: images.trocar,
    gallery: [images.trocar, images.cannulaHome, images.cannula],
    specs: standardSpecs(
      "Medical-grade stainless steel",
      "Tube size and bevel to drawing",
      "Clean machined or polished",
    ),
    applications: [
      "Trocar assemblies",
      "Cannula systems",
      "Instrument tube fittings",
    ],
    materials: ["Stainless steel 304 / 316"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["trocar", "cannula", "tube", "surgical"],
  },
  {
    slug: "instrument-handle",
    name: "SS Instrument Handle",
    category: "surgical",
    ref: "REF-SUR-308",
    shortDesc:
      "Turned stainless handle component for surgical instruments.",
    description:
      "A stainless instrument handle machined to drawing with a comfortable profile and clean ends for assembly into surgical tools.",
    image: images.cannula,
    gallery: [images.cannula, images.cannulaHome, images.trocar],
    specs: standardSpecs(
      "Stainless steel",
      "Length and grip profile to drawing",
      "Satin or polished finish",
    ),
    applications: [
      "Surgical instrument handles",
      "Reusable tool assemblies",
      "Specialty medical tools",
    ],
    materials: ["Stainless steel 304 / 316"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["handle", "instrument", "stainless", "surgical"],
  },
  {
    slug: "surgical-clamp",
    name: "Surgical Clamp",
    category: "surgical",
    ref: "REF-SUR-312",
    shortDesc:
      "Precision machined clamp component for surgical assemblies.",
    description:
      "A machined clamp component produced to drawing with accurate jaws and clean pivot geometry for surgical instrument assemblies.",
    image: images.trocar,
    gallery: [images.trocar, images.cannula, images.cannulaHome],
    specs: standardSpecs(
      "Stainless steel",
      "As per drawing",
      "Satin or polished",
    ),
    applications: [
      "Surgical clamps",
      "Instrument sub-assemblies",
      "Medical fixtures",
    ],
    materials: ["Stainless steel 304 / 316"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["clamp", "surgical", "stainless", "instrument"],
  },
  {
    slug: "instrument-tray",
    name: "Instrument Tray Component",
    category: "surgical",
    ref: "REF-SUR-318",
    shortDesc:
      "Fabricated stainless component for instrument tray assemblies.",
    description:
      "A stainless tray component cut and formed to drawing, with clean edges and accurate mounting points for instrument storage assemblies.",
    image: images.cannulaHome,
    gallery: [images.cannulaHome, images.cannula, images.trocar],
    specs: standardSpecs(
      "Stainless steel sheet",
      "Dimensions and gauge to drawing",
      "Clean or polished",
    ),
    applications: [
      "Instrument tray assemblies",
      "Sterilisation storage",
      "Medical workshop fixtures",
    ],
    materials: ["Stainless steel sheet"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["tray", "sheet", "stainless", "surgical"],
  },
  {
    slug: "phosphor-bronze-bushing",
    name: "Phosphor Bronze Bushing",
    category: "rail",
    ref: "REF-RAI-401",
    shortDesc:
      "Flanged wear-resistant bushing tailored for rolling stock and carriage use.",
    description:
      "A flanged phosphor bronze bushing machined to drawing for rail carriage and bogie applications, with a smooth bore and flat flange face.",
    image: images.bronzeAlt,
    gallery: [images.bronzeAlt, images.bronzeHome, images.bronze],
    specs: standardSpecs(
      "Phosphor bronze",
      "Bore, flange and length to drawing",
      "As machined, grooves optional",
    ),
    applications: [
      "Rail carriage bogies",
      "Rolling stock bearings",
      "Wear components",
    ],
    materials: ["Phosphor bronze"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["rail", "bushing", "bronze", "bogie"],
  },
  {
    slug: "brake-beam-pivot-pin",
    name: "Brake Beam Pivot Pin",
    category: "rail",
    ref: "REF-RAI-403",
    shortDesc:
      "Heavy-duty turned steel pin manufactured for carriage brake linkages.",
    description:
      "A stepped pivot pin turned from steel to drawing, with a cotter hole and clean bearing surfaces for rail carriage brake linkages.",
    image: images.brakePin,
    gallery: [images.brakePin, images.spline, images.bushingAlt],
    specs: standardSpecs(
      "Carbon or alloy steel",
      "Step diameters and length to drawing",
      "As machined or protective coating",
    ),
    applications: [
      "Carriage brake linkages",
      "Pivot assemblies",
      "Rolling stock hardware",
    ],
    materials: ["Carbon steel", "Alloy steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["rail", "pin", "brake", "steel"],
  },
  {
    slug: "rail-clip",
    name: "Rail Clip",
    category: "rail",
    ref: "REF-RAI-407",
    shortDesc:
      "Formed and machined clip for rail fastening assemblies.",
    description:
      "A rail clip produced to drawing from spring or mild steel, formed and finished for track fastening assemblies.",
    image: images.spline,
    gallery: [images.spline, images.splineAlt, images.brakePin],
    specs: standardSpecs(
      "Spring steel or mild steel",
      "Section and profile to drawing",
      "Zinc plated or painted",
    ),
    applications: [
      "Track fastening",
      "Rail securing assemblies",
      "Rolling stock fittings",
    ],
    materials: ["Spring steel", "Mild steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["rail", "clip", "fastening", "formed"],
  },
  {
    slug: "fish-plate-liner",
    name: "Fish Plate Liner",
    category: "rail",
    ref: "REF-RAI-411",
    shortDesc:
      "Machined liner for rail joint and fish plate assemblies.",
    description:
      "A liner component machined or cut to drawing for rail joint assemblies, with accurate thickness and clean contact faces.",
    image: images.bronzeHome,
    gallery: [images.bronzeHome, images.bronze, images.bronzeAlt],
    specs: standardSpecs(
      "Steel or bronze",
      "Thickness and profile to drawing",
      "As machined or treated",
    ),
    applications: [
      "Rail joint assemblies",
      "Fish plate fitting",
      "Track alignment",
    ],
    materials: ["Steel", "Bronze"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["rail", "liner", "fish plate", "joint"],
  },
  {
    slug: "tie-bar",
    name: "Tie Bar",
    category: "rail",
    ref: "REF-RAI-415",
    shortDesc:
      "Precision turned and threaded bar for rail assemblies.",
    description:
      "A tie bar turned and threaded to drawing, with clean ends and straightness controlled for rail and carriage assembly use.",
    image: images.splineAlt,
    gallery: [images.splineAlt, images.splineMobile, images.brakePin],
    specs: standardSpecs(
      "Carbon or alloy steel",
      "Diameter, thread and length to drawing",
      "As machined or plated",
    ),
    applications: [
      "Rail assembly tie rods",
      "Carriage bracing",
      "Rolling stock hardware",
    ],
    materials: ["Carbon steel", "Alloy steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["rail", "tie bar", "threaded", "bar"],
  },
];

export const featuredProducts = products.filter((product) => product.featured);

export const productsByCategory = (category: CategorySlug) =>
  products.filter((product) => product.category === category);

export const productBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);

export const relatedProducts = (product: Product, limit = 3) => {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.slug !== product.slug,
  );
  const others = products.filter(
    (item) => item.category !== product.category && item.slug !== product.slug,
  );
  return [...sameCategory, ...others].slice(0, limit);
};
