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

const productsDir = "/images/products";

const img = (slug: string, index: number, alt: string): ProductImage => ({
  src: `${productsDir}/${slug}/${slug}-${index}.jpeg`,
  alt,
});

const standardSpecs = (
  material: string,
  thread: string,
  finish: string,
): ProductSpec[] => [
  { label: "Material", value: material },
  { label: "Size / thread", value: thread },
  { label: "Tolerance", value: "As per customer drawing or sample" },
  { label: "Finish", value: finish },
  { label: "Standard", value: "Manufactured to customer drawing or sample" },
  { label: "MOQ", value: "Micro-batch and sample runs accepted" },
  { label: "Lead time", value: "Confirmed after drawing review" },
];

export const products: Product[] = [
  {
    slug: "mark-iv",
    name: "Mark IV",
    ref: "REF-001",
    shortDesc:
      "Brass adaptors, nozzles and square fittings for Mark IV air-brake assemblies.",
    description:
      "A range of turned and milled brass components used in Mark IV air-brake control assemblies, including threaded adaptors, square port blocks, nozzles and hex fittings. Each part is produced to sample or drawing with clean threads, drilled ports and flat seating faces.",
    image: img(
      "mark-iv",
      2,
      "Assorted brass Mark IV air-brake adaptors, nozzles and square fittings",
    ),
    gallery: [
      img(
        "mark-iv",
        2,
        "Assorted brass Mark IV air-brake adaptors, nozzles and square fittings",
      ),
      img("mark-iv", 1, "Brass Mark IV air-brake fittings arranged on a work surface"),
    ],
    specs: standardSpecs(
      "Free-cutting brass (IS 319)",
      "Threads and ports to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: [
      "Mark IV air-brake distributor assemblies",
      "Railway brake control pipework",
      "Pneumatic control blocks",
    ],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["mark iv", "air brake", "brass", "adaptor", "railway", "fitting"],
  },
  {
    slug: "dispipe",
    name: "Dispipe",
    ref: "REF-002",
    shortDesc: "Brass and steel discharge pipe assembly with machined hex end fittings.",
    description:
      "A pipe assembly for air-brake discharge lines, with a formed body and threaded or brazed hex ends. Supplied to sample with a clean bore, straight body and flat joint faces for a dependable seal.",
    image: img(
      "dispipe",
      1,
      "Discharge pipe assembly with brass and steel hex end fittings",
    ),
    gallery: [
      img("dispipe", 1, "Discharge pipe assembly with brass and steel hex end fittings"),
    ],
    specs: standardSpecs(
      "Brass and mild steel",
      "Pipe size and thread to sample or drawing",
      "Natural finish or protective coating",
    ),
    applications: [
      "Air-brake discharge lines",
      "Railway pneumatic pipework",
      "Compressor and valve connections",
    ],
    materials: ["Brass", "Mild steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["dispipe", "discharge pipe", "air brake", "railway", "assembly"],
  },
  {
    slug: "cage-mount-male-female",
    name: "Cage Mount (Male + Female)",
    ref: "REF-003",
    shortDesc: "Threaded brass cage mount supplied as a matching male and female pair.",
    description:
      "A male and female threaded mount pair with flanged bodies and machined bores, used to locate and secure valve cage assemblies. Produced to sample with clean thread forms and flat seating faces.",
    image: img(
      "cage-mount-male-female",
      1,
      "Brass male and female cage mount pair with flanged threaded bodies",
    ),
    gallery: [
      img(
        "cage-mount-male-female",
        1,
        "Brass male and female cage mount pair with flanged threaded bodies",
      ),
      img(
        "cage-mount-male-female",
        2,
        "Cage mount male and female pair viewed from the threaded ends",
      ),
    ],
    specs: standardSpecs(
      "Free-cutting brass",
      "Threads and bore to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: [
      "Valve cage location",
      "Air-brake valve assemblies",
      "Threaded mounting points",
    ],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["cage mount", "male female", "brass", "valve", "railway"],
  },
  {
    slug: "emergency-body",
    name: "Emergency Body",
    ref: "REF-004",
    shortDesc: "Machined emergency valve body with drilled ports and a brass seat disc.",
    description:
      "A machined body block for emergency brake valve assemblies, with stepped bores, cross ports and a matching brass seat disc. Manufactured to sample or drawing with clean internal passages and flat sealing faces.",
    image: img(
      "emergency-body",
      1,
      "Machined emergency valve body blocks with brass seat discs",
    ),
    gallery: [
      img(
        "emergency-body",
        1,
        "Machined emergency valve body blocks with brass seat discs",
      ),
      img("emergency-body", 2, "Emergency valve body block viewed from the port face"),
      img("emergency-body", 3, "Emergency valve body with drilled ports and brass disc"),
    ],
    specs: standardSpecs(
      "Aluminium alloy or steel body; brass seat",
      "Ports and bores to sample or drawing",
      "As machined or protective coating",
    ),
    applications: [
      "Emergency brake valve assemblies",
      "Railway air-brake controls",
      "Pneumatic valve blocks",
    ],
    materials: ["Aluminium alloy", "Steel", "Brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["emergency body", "valve body", "air brake", "railway", "brass"],
  },
  {
    slug: "alarm-adaptor",
    name: "Alarm Adaptor",
    ref: "REF-005",
    shortDesc: "Brass male-to-male alarm valve adaptor supplied with a hex lock nut.",
    description:
      "A turned brass adaptor with threads at both ends and a hex body, supplied with a matching lock nut for alarm valve connections. Machined to sample with clean threads and a straight through-bore.",
    image: img(
      "alarm-adaptor",
      1,
      "Brass alarm valve adaptors with hex bodies and matching lock nuts",
    ),
    gallery: [
      img(
        "alarm-adaptor",
        1,
        "Brass alarm valve adaptors with hex bodies and matching lock nuts",
      ),
    ],
    specs: standardSpecs(
      "Free-cutting brass",
      "Threads to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: [
      "Alarm valve connections",
      "Pneumatic and air lines",
      "Threaded pipe adaptation",
    ],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["alarm adaptor", "brass", "adaptor", "lock nut", "valve"],
  },
  {
    slug: "alarm-nipple",
    name: "Alarm Nipple",
    ref: "REF-006",
    shortDesc: "Bullet-profile brass alarm nipple with a metered orifice.",
    description:
      "A small turned brass nipple with a rounded nose and fine orifice, used in alarm valve and pneumatic sensing lines. Produced to sample with a burr-free bore and a clean seating shoulder.",
    image: img(
      "alarm-nipple",
      1,
      "Bullet-profile brass alarm nipples with small orifices",
    ),
    gallery: [
      img("alarm-nipple", 1, "Bullet-profile brass alarm nipples with small orifices"),
      img("alarm-nipple", 2, "Brass alarm nipple showing the rounded nose and bore"),
    ],
    specs: standardSpecs(
      "Free-cutting brass",
      "Body and orifice to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: [
      "Alarm valve sensing lines",
      "Pneumatic signal lines",
      "Flow restriction points",
    ],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["alarm nipple", "brass", "nipple", "orifice", "valve"],
  },
  {
    slug: "aluminium-knob-small",
    name: "Aluminium Knob (Small)",
    ref: "REF-007",
    shortDesc: "Small five-lobe aluminium knob with a square drive bore.",
    description:
      "A small cast and machined aluminium knob with a five-lobe grip and a central square or hex drive, used as a hand control on valves and adjustment screws. Supplied to sample with a clean bore and deburred edges.",
    image: img(
      "aluminium-knob-small",
      1,
      "Small five-lobe aluminium control knobs with square drive bores",
    ),
    gallery: [
      img(
        "aluminium-knob-small",
        1,
        "Small five-lobe aluminium control knobs with square drive bores",
      ),
      img("aluminium-knob-small", 2, "Small aluminium knob viewed from the drive side"),
    ],
    specs: standardSpecs(
      "Aluminium",
      "Drive size and boss to sample or drawing",
      "As cast and machined, or anodised on request",
    ),
    applications: ["Valve hand controls", "Adjustment knobs", "Equipment controls"],
    materials: ["Aluminium"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["aluminium knob", "knob", "hand control", "star knob", "small"],
  },
  {
    slug: "cage-mount",
    name: "Cage Mount",
    ref: "REF-008",
    shortDesc: "Threaded cage mount bush with external grooves and a flanged shoulder.",
    description:
      "A turned threaded mount with a flanged shoulder and external relief grooves, used to seat and retain a valve cage. Machined to sample with clean threads and a flat seating face.",
    image: img(
      "cage-mount",
      1,
      "Threaded cage mount bushes with external grooves and flanged shoulders",
    ),
    gallery: [
      img(
        "cage-mount",
        1,
        "Threaded cage mount bushes with external grooves and flanged shoulders",
      ),
      img("cage-mount", 2, "Cage mount bush showing the threaded body and flange"),
    ],
    specs: standardSpecs(
      "Brass or steel as per sample",
      "Threads and bore to sample or drawing",
      "Natural finish or plated on request",
    ),
    applications: [
      "Valve cage retention",
      "Air-brake valve bodies",
      "Threaded mounting seats",
    ],
    materials: ["Brass", "Steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["cage mount", "bush", "threaded", "valve", "railway"],
  },
  {
    slug: "disting",
    name: "Disting",
    ref: "REF-009",
    shortDesc: "Small turned brass discs, jets and plugs for distributor assemblies.",
    description:
      "A set of small brass components, including orifice discs, plugs and seating washers used in distributor valve assemblies. Turned and drilled to sample with fine metering holes and flat seating faces.",
    image: img(
      "disting",
      1,
      "Assorted brass distributor discs, jets, plugs and seating washers",
    ),
    gallery: [
      img(
        "disting",
        1,
        "Assorted brass distributor discs, jets, plugs and seating washers",
      ),
      img("disting", 2, "Small brass distributor components laid out on a surface"),
      img("disting", 3, "Brass orifice discs and plugs for distributor assemblies"),
      img("disting", 4, "Close view of small brass distributor jets and washers"),
      img("disting", 5, "Brass distributor valve components including threaded plugs"),
      img("disting", 6, "Small brass discs and seating parts for distributor valves"),
    ],
    specs: standardSpecs(
      "Free-cutting brass",
      "Disc, jet and thread sizes to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: [
      "Distributor valve assemblies",
      "Pneumatic metering points",
      "Valve seating components",
    ],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["disting", "distributor", "brass", "jet", "disc", "valve"],
  },
  {
    slug: "emergency-parts",
    name: "Emergency Parts",
    ref: "REF-010",
    shortDesc: "Assorted machined parts for emergency valve overhaul.",
    description:
      "A mixed set of small machined components for emergency valve servicing, including threaded caps, strainer bodies and seat parts. Supplied to sample or drawing with clean threads and matching bores.",
    image: img(
      "emergency-parts",
      1,
      "Assorted machined emergency valve parts including caps and strainer bodies",
    ),
    gallery: [
      img(
        "emergency-parts",
        1,
        "Assorted machined emergency valve parts including caps and strainer bodies",
      ),
      img("emergency-parts", 2, "Emergency valve service parts laid out for inspection"),
    ],
    specs: standardSpecs(
      "Steel and brass as per sample",
      "Sizes to sample or drawing",
      "As machined or protective coating",
    ),
    applications: [
      "Emergency valve overhaul",
      "Air-brake servicing",
      "Replacement caps and seats",
    ],
    materials: ["Steel", "Brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["emergency parts", "valve parts", "overhaul", "railway", "brass"],
  },
  {
    slug: "maica",
    name: "Maica",
    ref: "REF-011",
    shortDesc: "Brass hex blanking plug with a threaded shank.",
    description:
      "A turned brass plug with a hex head and threaded shank, used to blank off unused ports in valve and pipe assemblies. Produced to sample with a clean thread and flat sealing face.",
    image: img("maica", 1, "Brass hex blanking plug with a threaded shank"),
    gallery: [
      img("maica", 1, "Brass hex blanking plug with a threaded shank"),
      img("maica", 2, "Brass blanking plug viewed from the hex head"),
      img("maica", 3, "Brass threaded plug showing the shank and sealing face"),
    ],
    specs: standardSpecs(
      "Free-cutting brass",
      "Thread size to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: [
      "Port blanking",
      "Valve and pipe assemblies",
      "Test and access points",
    ],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["maica", "plug", "blanking plug", "brass", "hex"],
  },
  {
    slug: "orc-regulator",
    name: "ORC Regulator",
    ref: "REF-012",
    shortDesc: "Machined regulator body and flange set for ORC valve assemblies.",
    description:
      "A machined regulator body with a flanged cover and drilled mounting holes, supplied for ORC regulator assemblies. Produced to sample with flat sealing faces and accurately spaced bores.",
    image: img(
      "orc-regulator",
      1,
      "Machined ORC regulator bodies and flanged covers with drilled holes",
    ),
    gallery: [
      img(
        "orc-regulator",
        1,
        "Machined ORC regulator bodies and flanged covers with drilled holes",
      ),
      img("orc-regulator", 2, "ORC regulator body showing the recessed sealing face"),
      img("orc-regulator", 3, "ORC regulator body and cover set laid out on a surface"),
    ],
    specs: standardSpecs(
      "Aluminium alloy or steel as per sample",
      "Bores and mounting holes to sample or drawing",
      "As machined or protective coating",
    ),
    applications: [
      "ORC regulator assemblies",
      "Pneumatic pressure control",
      "Valve body and cover sets",
    ],
    materials: ["Aluminium alloy", "Steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["orc regulator", "regulator", "body", "flange", "railway"],
  },
  {
    slug: "brass-threaded-sleeve",
    name: "Brass Threaded Sleeve",
    ref: "REF-013",
    shortDesc: "Brass threaded sleeve with a cross-hole and stepped bore.",
    description:
      "A turned brass sleeve with external threads, a stepped internal bore and a small cross-hole, used as a threaded insert or locating sleeve in valve and pipe assemblies. Machined to sample with clean threads and a burr-free bore.",
    image: img(
      "brass-threaded-sleeve",
      1,
      "Brass threaded sleeve with a cross-hole and stepped internal bore",
    ),
    gallery: [
      img(
        "brass-threaded-sleeve",
        1,
        "Brass threaded sleeve with a cross-hole and stepped internal bore",
      ),
    ],
    specs: standardSpecs(
      "Free-cutting brass",
      "Thread, bore and cross-hole to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: ["Threaded inserts", "Locating sleeves", "Valve and pipe assemblies"],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["brass", "threaded sleeve", "bush", "insert", "cross hole"],
  },
  {
    slug: "brass-hex-nipple",
    name: "Brass Hex Nipple with Lock Nut",
    ref: "REF-014",
    shortDesc: "Long brass hex nipple supplied with a stainless lock nut and adaptor.",
    description:
      "A long brass hex nipple with threaded ends, supplied with a matching lock nut and adaptor for gas, air and water connections. Machined to sample with clean threads and a straight through-bore.",
    image: img(
      "brass-hex-nipple",
      1,
      "Long brass hex nipple with a stainless lock nut and adaptor",
    ),
    gallery: [
      img(
        "brass-hex-nipple",
        1,
        "Long brass hex nipple with a stainless lock nut and adaptor",
      ),
      img(
        "brass-hex-nipple",
        2,
        "Brass hex nipple and stainless adaptor viewed from the threaded ends",
      ),
    ],
    specs: standardSpecs(
      "Brass, with stainless steel nut and adaptor as per sample",
      "BSP, NPT or metric threads to sample",
      "Natural brass; stainless parts as machined",
    ),
    applications: [
      "Gas and air connections",
      "Plumbing adaptors",
      "Compressor and pipe lines",
    ],
    materials: ["Brass", "Stainless steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["brass", "hex nipple", "lock nut", "adaptor", "pipe fitting"],
  },
  {
    slug: "brass-hex-union",
    name: "Brass Hex Union",
    ref: "REF-015",
    shortDesc: "Double-hex brass union for joining two threaded pipe ends.",
    description:
      "A brass union with two hex bodies and male threads at each end, used to join pipe or tube runs. Produced to sample with clean threads and square seating faces.",
    image: img(
      "brass-hex-union",
      1,
      "Double-hex brass unions with male threads at both ends",
    ),
    gallery: [
      img("brass-hex-union", 1, "Double-hex brass unions with male threads at both ends"),
      img("brass-hex-union", 2, "Brass hex union showing the internal bore"),
      img("brass-hex-union", 3, "Brass hex union pair laid out on a work surface"),
    ],
    specs: standardSpecs(
      "Free-cutting brass",
      "Thread size and length to sample or drawing",
      "Natural brass or plated on request",
    ),
    applications: [
      "Pipe and tube connections",
      "Gas and water lines",
      "Pneumatic circuits",
    ],
    materials: ["Free-cutting brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["brass", "hex union", "union", "coupling", "pipe fitting"],
  },
  {
    slug: "brass-insert-nut",
    name: "Brass Insert Nut",
    ref: "REF-016",
    shortDesc: "Stainless hex nut with a threaded brass insert.",
    description:
      "A hex nut with a pressed-in brass threaded insert, used where a durable brass thread is required in a stainless or plated body. Supplied to sample with clean threads and a flush insert face.",
    image: img("brass-insert-nut", 1, "Stainless hex nut with a threaded brass insert"),
    gallery: [
      img("brass-insert-nut", 1, "Stainless hex nut with a threaded brass insert"),
      img("brass-insert-nut", 2, "Brass insert nut viewed from the threaded opening"),
      img("brass-insert-nut", 3, "Brass insert nut showing the hex body and insert"),
    ],
    specs: standardSpecs(
      "Stainless steel body with brass insert as per sample",
      "Thread size to sample or drawing",
      "As machined or polished on request",
    ),
    applications: [
      "Threaded inserts",
      "Sanitary and plumbing fittings",
      "Equipment assemblies",
    ],
    materials: ["Stainless steel", "Brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["brass insert nut", "insert", "hex nut", "stainless", "pipe fitting"],
  },
  {
    slug: "vacuum-parts",
    name: "Vacuum Parts",
    ref: "REF-017",
    shortDesc:
      "Chrome-plated vacuum brake valve components including hose barbs, adaptors, nuts and pins.",
    description:
      "A range of machined and chrome-plated components for vacuum brake valve and hose assemblies, including hose barbs, threaded adaptors, hex lock nuts, a clevis pin, seating washers and grub screws. Supplied to sample or drawing with clean threads, smooth barb profiles and flat sealing faces.",
    image: img(
      "vacuum-parts",
      1,
      "Assorted chrome-plated vacuum brake hose barbs, adaptors, nuts and pins",
    ),
    gallery: [
      img(
        "vacuum-parts",
        1,
        "Assorted chrome-plated vacuum brake hose barbs, adaptors, nuts and pins",
      ),
      img(
        "vacuum-parts",
        2,
        "Vacuum brake valve parts laid out including barbs, washers and a clevis pin",
      ),
    ],
    specs: standardSpecs(
      "Brass and steel, chrome plated as per sample",
      "Threads, barbs and bores to sample or drawing",
      "Chrome plated or natural finish on request",
    ),
    applications: [
      "Vacuum brake valve assemblies",
      "Railway vacuum hose connections",
      "Pneumatic and vacuum pipework",
    ],
    materials: ["Brass", "Steel"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: true,
    tags: ["vacuum parts", "vacuum brake", "hose barb", "railway", "chrome plated"],
  },
  {
    slug: "aluminium-lamp-holder",
    name: "Aluminium Lamp Holder",
    ref: "REF-018",
    shortDesc:
      "Machined aluminium lamp holder with a threaded sleeve, flange ring and matching nut.",
    description:
      "A machined aluminium lamp holder assembly with a threaded sleeve, flanged body and matching washer and hex nut, used to mount and retain lamp fittings. Produced to sample with clean threads, a smooth bore and a flat seating face.",
    image: img(
      "aluminium-lamp-holder",
      1,
      "Machined aluminium lamp holder with threaded sleeve, ring and hex nut",
    ),
    gallery: [
      img(
        "aluminium-lamp-holder",
        1,
        "Machined aluminium lamp holder with threaded sleeve, ring and hex nut",
      ),
      img(
        "aluminium-lamp-holder",
        2,
        "Aluminium lamp holder assembled with the threaded body and flange ring",
      ),
    ],
    specs: standardSpecs(
      "Aluminium",
      "Threads and bore to sample or drawing",
      "As machined or anodised on request",
    ),
    applications: [
      "Lamp and signal holders",
      "Lighting fittings",
      "Equipment mounting points",
    ],
    materials: ["Aluminium"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["aluminium lamp holder", "lamp holder", "lighting", "aluminium", "fitting"],
  },
  {
    slug: "side-nipple",
    name: "Side Nipple",
    ref: "REF-019",
    shortDesc: "Chrome-plated side nipple with a threaded end and multi-step hose barb.",
    description:
      "A chrome-plated side nipple with a male threaded end, a hex body and a multi-step hose barb for a secure hose grip. Machined to sample with clean threads and a burr-free bore for vacuum and air line connections.",
    image: img(
      "side-nipple",
      1,
      "Chrome-plated side nipples with threaded ends and multi-step hose barbs",
    ),
    gallery: [
      img(
        "side-nipple",
        1,
        "Chrome-plated side nipples with threaded ends and multi-step hose barbs",
      ),
    ],
    specs: standardSpecs(
      "Steel or brass, chrome plated as per sample",
      "Thread and barb size to sample or drawing",
      "Chrome plated or natural finish on request",
    ),
    applications: [
      "Vacuum and air hose connections",
      "Railway brake hose assemblies",
      "Pneumatic pipe fittings",
    ],
    materials: ["Steel", "Brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["side nipple", "hose barb", "nipple", "vacuum", "railway"],
  },
  {
    slug: "top-nipple",
    name: "Top Nipple",
    ref: "REF-020",
    shortDesc:
      "Chrome-plated top nipple with a long threaded body, hex shoulder and collar.",
    description:
      "A chrome-plated top nipple with a long threaded shank, hex shoulder and locating collar, used in vacuum and air brake pipe connections. Machined to sample with clean threads, a straight bore and flat seating faces.",
    image: img(
      "top-nipple",
      1,
      "Chrome-plated top nipples with long threaded bodies and hex shoulders",
    ),
    gallery: [
      img(
        "top-nipple",
        1,
        "Chrome-plated top nipples with long threaded bodies and hex shoulders",
      ),
    ],
    specs: standardSpecs(
      "Steel or brass, chrome plated as per sample",
      "Thread and body length to sample or drawing",
      "Chrome plated or natural finish on request",
    ),
    applications: [
      "Vacuum brake valve connections",
      "Railway air-brake pipework",
      "Pneumatic fittings",
    ],
    materials: ["Steel", "Brass"],
    moq: "Micro-batch and sample runs accepted",
    leadTime: "Confirmed after drawing review",
    featured: false,
    tags: ["top nipple", "nipple", "vacuum", "railway", "threaded fitting"],
  },
];

export const featuredProducts = products.filter((product) => product.featured);

export const productBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);

export const relatedProducts = (product: Product, limit = 3) => {
  const ranked = products
    .filter((item) => item.slug !== product.slug)
    .map((item) => ({
      item,
      score: item.tags.filter((tag) => product.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score);

  return ranked.slice(0, limit).map((entry) => entry.item);
};
