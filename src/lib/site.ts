// Shared site data for READS — Rural Education and Development Society.
// Content and contact details are taken from the original READS website.
// All media is served from the project's public/ folder — B stays empty.


export const B = "";

export const org = {
  name: "READS",
  fullName: "Rural Education and Development Society",
  tagline: "Rural Education & Development Society",
  logo: `${B}/images/reads-logo.png`,
  since: 2005,
  region: "Northern Chhattisgarh",
};

export const contact = {
  addressLines: [
    "READS (Rural Education and Development Society)",
    "Tiwari Colony, Darbari Toli",
    "Block & District Jashpur, Chhattisgarh, India",
  ],
  phone: "+91-9406125101",
  phoneHref: "tel:+919406125101",
  email: "readsjsp01@gmail.com",
  emailHref: "mailto:readsjsp01@gmail.com",
  hours: "Mon–Sat, 9:00 AM – 6:00 PM IST",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61558970039052" },
  { label: "Instagram", href: "https://www.instagram.com/readsjashpur" },
  { label: "YouTube", href: "https://www.youtube.com/@readsjash/videos" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/reads-chattishgarh-3509b1327" },
];

export type NavChild = { label: string; to: string; hash?: string };
export type NavItem = { label: string; to: string; children?: NavChild[] };

export const focusSlugs = [
  "agriculture",
  "natural-farming",
  "horticulture",
  "water-soil-conservation",
  "climate-resilience",
  "women-empowerment",
  "livelihood-livestock",
  "health-nutrition",
  "fpo-market-linkages",
  "institution-building",
  "rural-development-advocacy",
];

export const nav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Work", to: "/our-work" },
  { label: "Resources", to: "/resources" },
  { label: "News & Events", to: "/news" },
  { label: "Contact Us", to: "/contact" },
];

/** Footer links: the main bar plus Career, which is not a main navigation item. */
export const footerNav: NavItem[] = [...nav, { label: "Awards & Achievements", to: "/awards" }, { label: "Careers", to: "/career" }];

/** The call-to-action button at the end of the main bar. */
export const navCta = { label: "Support Us", to: "/donate" } as const;

/**
 * Extra addresses a main navigation item stays lit on. Its own page and every
 * address below it are already lit; these are the pages that belong to an item
 * but live at their own address.
 */
export const navExtraActive: Record<string, string[]> = {
  "/about": ["/members", "/partners"],
  "/resources": ["/awards"],
  "/contact": ["/career"],
};

/**
 * One item in a landing page's secondary navigation: a section on the page, or another page.
 * `spy` names a section on the current page that lights a page link while it is read.
 */
export type SectionNavItem = { label: string; to?: string; hash?: string; spy?: string };

// Impact statistics. Figures are exactly as supplied in the homepage design brief;
// labels follow the old READS site's own wording ("20,500+ smallholder and tribal
// families across 505 villages, 13 blocks, and 1,000+ SHGs").
export const stats = [
  { value: "20,500+", label: "Families Supported" },
  { value: "1,000+", label: "Self-Help Groups" },
  { value: "505", label: "Villages Across 3 Districts" },
  { value: "13", label: "Blocks in Jashpur, Balrampur & Surajpur" },
];

export const impactSupportLine =
  "Together, we are working towards stronger, more resilient rural communities.";

// Homepage copy. Every figure and claim comes from READS' own information elsewhere in this file.
export const homePage = {
  hero: {
    eyebrow: "Rural Education and Development Society",
    badge: "Jashpur · Northern Chhattisgarh",
    titleLead: "Building Stronger Rural Communities",
    titleAccent: "Through Sustainable Development.",
    introLead: "Dedicated to Rural Upliftment,",
    intro:
      "READS works alongside rural and tribal communities in Northern Chhattisgarh to strengthen livelihoods, improve natural resource management and build inclusive community institutions.",
    slides: [
      { img: "/images/hero/hero-slide-3-family-wide.jpg", alt: "A farming couple holding a basket of freshly picked fruit", cap: "A farming family with their orchard harvest", pos: "84% 30%", posWide: "45% 30%" },
      { img: "/images/hero/hero-slide-4-harvest.jpg", alt: "A woman carrying a crate of harvested vegetables beside paddy fields", cap: "Women in the fields" },
      { img: "/images/hero/hero-slide-1-pears.jpg", alt: "A farmer emptying a basket of freshly picked pears onto a harvest pile", cap: "Pear harvest in Jashpur" },
      { img: "/images/hero/hero-slide-2-wadi.jpg", alt: "Agricultural field with an irrigation channel", cap: "Fields in a project village" },
      { img: "/images/hero/hero-slide-5-community.jpg", alt: "Community members gathered in an open field", cap: "A village gathering" },
    ],
  },
  impact: {
    eyebrow: "Our Impact",
    titleLead: "Progress Built",
    titleAccent: "With Communities.",
    note: "READS' work is rooted in long-term relationships with rural communities. We track progress through project-level information on participation, land and water resources, livelihood activities, community institutions and market engagement.",
  },
  about: {
    eyebrow: "Who We Are",
    title: "A Grassroots Development Organisation in Jashpur.",
    intro:
      "READS is a grassroots development organisation based in Jashpur, Chhattisgarh. We work with farmers, women's collectives and rural institutions to respond to local development priorities. Our approach connects sustainable agriculture and horticulture with water conservation, livelihood development, health and nutrition, market access and community-led action.",
    image: "/images/farmers/women-farmer-orchard.jpg",
    imageAlt: "A farmer standing among climbing vegetable vines in his field",
    inset: "/images/gallery/gallery-field-1.jpeg",
    insetAlt: "Two farmers sitting together in a field",
    approachTitle: "Our Approach",
    approachLead:
      "We begin with local priorities and work with communities to identify practical solutions. Through training, demonstrations, institution-building and partnerships, READS supports people to strengthen their skills, make better use of local resources and sustain development initiatives over time.",
  },
  focus: {
    eyebrow: "Our Work",
    title: "Four Programme Pillars.",
    note: "We bring together practical knowledge, community participation and partnerships to support lasting improvements in rural livelihoods and local ecosystems.",
  },
  news: {
    eyebrow: "News & Events",
    title: "Latest Updates From the Field.",
    note: "Dated updates from READS' project areas.",
  },
  stories: {
    eyebrow: "Stories of Change",
    title: "Change Led by Farmers and Communities.",
    note: "Read how farmers, women's groups and community institutions are applying new knowledge, strengthening livelihoods and developing local solutions.",
  },
  support: {
    eyebrow: "Support Our Work",
    title: "Support Community-Led Rural Development.",
    intro:
      "Your support can help strengthen initiatives that respond to local priorities in sustainable agriculture, water security, women's livelihoods, community institutions and rural well-being. READS is committed to responsible use of contributions and transparent communication about supported activities.",
    trust: "For information about a specific programme or the use of a contribution, contact READS directly.",
  },
  partners: {
    eyebrow: "Working Together",
    title: "Our Partners.",
    note: "Partnerships help connect community priorities with technical knowledge, programme resources and institutional support.",
  },
  closing: {
    title: "Be Part of Community-Led Rural Development",
    intro: "Connect with READS to learn about our programmes, explore partnerships or share an idea for working together.",
  },
} as const;

// How READS works (document section 6.2, "Our approach").
export const approachThemes = [
  { t: "Community Participation", d: "Involving local people in identifying needs, planning activities and reviewing progress." },
  { t: "Capacity Building", d: "Strengthening knowledge, skills and institutions through training, demonstrations and ongoing support." },
  { t: "Integrated Development", d: "Connecting agriculture, water, livelihoods, health, markets and community institutions." },
  { t: "Partnership", d: "Working with public institutions, development agencies and local stakeholders." },
  { t: "Learning & Accountability", d: "Documenting progress, challenges and lessons to improve programme quality." },
];


// Donations: the QR code is the only payment detail shown on the site. QR image lives in public/images/.
export const payment = {
  heading: "Scan to Donate",
  qr: "/images/pnb-upi-qr.png",
  apps: "Google Pay, PhonePe, Paytm, BHIM or any bank UPI app",
};

/** Organisation and project figures, each with its source and reporting basis (document sections 4 and 8). */
export const impactNotes = [
  "Website reach figures requested by READS: 20,500+ families supported; 1,000+ Self-Help Groups; 505 villages across 3 districts; 13 blocks in Jashpur, Balrampur & Surajpur.",
  "CSSDA (Chhattisgarh State Government): 2,000+ farmers trained.",
  "Tora–Parasura watershed: 293 families (public project statistics).",
  "Devsara–Jamhati watershed: 422 families (public project statistics).",
  "FPO membership (historical project statistics): Harit Kranti 1,007; Hariyali 523.",
  "NABARD TDF – Bagicha–Manora / PVTG: target of 300 tribal families across 11 villages, including 100 PVTG families, over five years.",
  "Beekeeping – Manora (DMF with IIT Bombay): 50 beekeepers across nine villages; 100 honeybee colonies distributed in September 2023.",
  "LEDP – Scented rice (NABARD): 155 women from 14 SHGs across eight villages in Bagicha block; completed March 2018.",
  "Kuposhan Se Bachav (NABFOUNDATION): 640 family baselines across 10 villages and 300 selected beneficiaries.",
];

export const pillars = [
  {
    n: "01",
    roman: "I",
    slug: "pillar-1",
    tone: "tone-agri",
    t: "Sustainable Agriculture & Horticulture",
    d: "Supporting farmers with improved practices, crop diversification, orchard development and natural farming.",
    focus: "Agriculture, Natural Farming and Horticulture.",
    photo: "/images/hero/hero-slide-1-pears.jpg",
    photoAlt: "Farmers harvesting pears from an orchard in Jashpur",
    img: "pillar-1-sustainable-agriculture",
    a: ["Agriculture", "Natural Farming", "Horticulture"],
  },
  {
    n: "02",
    roman: "II",
    slug: "pillar-2",
    tone: "tone-water",
    t: "Water, Soil & Climate Resilience",
    d: "Promoting watershed development, soil conservation, water harvesting and climate-responsive practices.",
    focus: "Water & Soil Conservation and Climate Resilience.",
    photo: "/images/stories/ramprasad-ram-nabard-wdp.jpg",
    photoAlt: "Villagers digging soil and water conservation trenches on farmland",
    img: "pillar-2-water-climate",
    a: ["Water & Soil Conservation", "Climate Resilience"],
  },
  {
    n: "03",
    roman: "III",
    slug: "pillar-3",
    tone: "tone-community",
    t: "Community Well-being & Livelihoods",
    d: "Strengthening women's collectives, livestock-based livelihoods, nutrition awareness and household resilience.",
    focus: "Women Empowerment, Livelihood & Livestock and Health & Nutrition.",
    photo: "/images/hero/hero-slide-3-family.jpg",
    photoAlt: "A farming couple holding a basket of freshly picked fruit",
    img: "pillar-3-community-wellbeing",
    a: ["Women Empowerment", "Livelihood & Livestock", "Health & Nutrition"],
  },
  {
    n: "04",
    roman: "IV",
    slug: "pillar-4",
    tone: "tone-markets",
    t: "Markets, Institutions & Rural Development",
    d: "Supporting FPOs, value addition, market linkages and accountable community institutions.",
    focus: "FPO & Market Linkages, Institution Building and Rural Development & Advocacy.",
    photo: "/images/stories/harit-kranti-fpo-success-story.jpg",
    photoAlt: "Farmer producer organisation members at a stall displaying local produce",
    img: "pillar-4-fpo-markets-governance",
    a: ["FPO & Market Linkages", "Institution Building", "Rural Development & Advocacy"],
  },
];

/** The eleven focus areas, numbered in order and grouped by pillar. Names are fixed by READS. */
export const focusAreas = pillars.flatMap((p, pi) =>
  p.a.map((t) => ({ pillar: pi + 1, t, slug: t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })),
).map((f, i) => ({ ...f, n: String(i + 1).padStart(2, "0") }));

/** Every focus area's own page, keyed by the slug in `focusAreas`. */
export const focusAreaPaths = {
  agriculture: "/our-work/agriculture",
  "natural-farming": "/our-work/natural-farming",
  horticulture: "/our-work/horticulture",
  "water-and-soil-conservation": "/our-work/water-soil-conservation",
  "climate-resilience": "/our-work/climate-resilience",
  "women-empowerment": "/our-work/women-empowerment",
  "livelihood-and-livestock": "/our-work/livelihood-livestock",
  "health-and-nutrition": "/our-work/health-nutrition",
  "fpo-and-market-linkages": "/our-work/fpo-market-linkages",
  "institution-building": "/our-work/institution-building",
  "rural-development-and-advocacy": "/our-work/rural-development-advocacy",
} as const;

// Agriculture focus-area page. Every figure, project and practice below is taken from
// READS' own published information elsewhere in this file — nothing is invented.
export const agriculturePage = {
  eyebrow: "Sustainable Agriculture & Horticulture",
  title: "Supporting Farmers With Knowledge, Skills and Better Practices.",
  intro:
    "READS works with small and marginal farmers to strengthen agricultural practices, improve farm planning and diversify production. Activities may include farmer training, demonstrations, improved crop management, seed and input awareness, intercropping and technical guidance. The aim is to help farmers make informed decisions, use local resources efficiently and strengthen household farm livelihoods.",
  image: "/images/work/farmer-paddy-field.jpg",
  imageAlt: "A farmer standing in a ripening paddy field",
  focus: {
    title: "Supporting Farming Communities.",
    intro: "Explore READS' work related to agriculture and its role in rural livelihoods and community development.",
    figures: [
      { value: "20,500+", label: "Families supported" },
      { value: "2,000+", label: "Farmers trained through CSSDA" },
      { value: "505", label: "Villages across 3 districts" },
      { value: "13", label: "Blocks in Jashpur, Balrampur & Surajpur" },
    ],
    work: [
      {
        icon: "orchard",
        t: "WADI Orchard Development",
        d: "Supporting tribal households through orchard-based farming, intercrops, natural resource management and livelihood diversification.",
      },
      {
        icon: "collective",
        t: "Tomato & Chilli Cultivation",
        d: "READS facilitates the scaling up of tomato and chilli cultivation by offering comprehensive support to farmers.",
      },
      {
        icon: "processing",
        t: "Post-Processing Facilities",
        d: "To ensure farmers benefit fully from their produce, READS has established post-processing facilities for scented rice and cashew in Jashpur.",
      },
    ],
    photos: [
      { src: "/images/work/paddy-transplanting.jpg", alt: "A farmer transplanting paddy seedlings in a flooded field" },
      { src: "/images/work/couple-tomato-basket.jpg", alt: "A farming couple holding a basket of freshly picked tomatoes" },
      { src: "/images/work/vegetable-rows.jpg", alt: "A farmer walking between rows of vegetable crops" },
    ],
  },
  approach: {
    title: "Building a Sustainable Agricultural Future.",
    intro:
      "READS' agriculture-related initiatives, practices and community activities, drawn from the organisation's own records.",
    milestones: [
      { year: "2016-17", d: "Bagicha I WADI project (NABARD Tribal Development Fund) completed across 4 villages of Bagicha block." },
      { year: "2018", d: "Bagicha II WADI project completed across 6 villages of Bagicha block." },
    ],
    initiatives: [
      {
        t: "NABARD Tribal Development Fund – Bagicha–Manora / PVTG",
        d: "Orchard-based farming, livestock development and sustainable livelihood opportunities for tribal households in Bagicha and Manora blocks, with a target of 300 tribal families across 11 villages, including 100 PVTG families.",
      },
      {
        t: "Comprehensive Skill Development Scheme for Agriculture (CSSDA)",
        d: "Through the Chhattisgarh State Government's CSSDA, READS has trained over 2,000 farmers, enhancing their agricultural practices.",
      },
    ],
    storySlugs: ["kishore-kujur-tribal-farmer-story", "mukesh-devsara-jamhati-wdf", "dineshwar-ram-devsara-prosperity"],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Natural Farming", to: "/our-work/natural-farming", photo: "/images/work/jiva-cabbage-rows.jpg", photoAlt: "Cabbage rows on a natural farming plot under the JIVA project" },
      { t: "Horticulture", to: "/our-work/horticulture", photo: "/images/work/pear-harvest-pile.jpg", photoAlt: "A farmer beside a large pile of freshly harvested pears" },
      { t: "Water & Soil Conservation", to: "/our-work/water-soil-conservation", photo: "/images/work/trench-digging.jpg", photoAlt: "Villagers digging a soil and water conservation trench" },
    ],
  },
} as const;

// Natural Farming focus-area page. Wording of the initiatives and practices is taken from
// READS' own published Natural Farming page; photos are READS' JIVA field photos.
export const naturalFarmingPage = {
  eyebrow: "Sustainable Agriculture & Horticulture",
  title: "Promoting Resource-Efficient and Nature-Positive Farming.",
  intro:
    "READS supports farmers to explore natural and low-external-input farming practices suited to local conditions. Activities may include preparation and use of locally made bio-inputs, composting, indigenous seed practices, mixed cropping and soil-health improvement.",
  image: "/images/work/jiva-cabbage-rows.jpg",
  imageAlt: "Cabbage rows on a natural farming plot under the JIVA project",
  focus: {
    title: "Encouraging Sustainable Farming Practices.",
    intro: "Explore READS' work related to natural farming through verified initiatives, community activities and agricultural practices.",
    overviewTitle: "Restoring Living Soils and Ecological Balance",
    overview: [
      "The NABARD JIVA initiative in Shankargarh-II block, Balrampur district, promoted natural and resource-efficient farming practices, including locally prepared bio-inputs and improved farm management.",
      "In December 2024, a Participatory Rural Appraisal under the JIVA project was organised in the villages of Jamhore and Bhuneshwarpur in Shankargarh block to involve farmers in planning.",
      "READS' organisational information indicates the JIVA project completed on 30 June 2026.",
    ],
    partner: { name: "NABARD – JIVA", logo: "/images/partners/nabard.png", d: "NABARD supported the JIVA natural farming project in Shankargarh-II block, Balrampur district." },
    practicesTitle: "Practices Promoted",
    practices: [
      "Preparation and use of locally made bio-inputs.",
      "Composting.",
      "Indigenous seed practices.",
      "Mixed cropping and soil-health improvement.",
    ],
  },
  work: {
    title: "Supporting Farming Communities.",
    intro:
      "READS' natural farming activities and experiences from farming communities, shown through READS' own field photographs.",
    items: [
      {
        tag: "NABARD JIVA",
        t: "JIVA Farmer Samagam",
        d: "Farmers and READS staff at a JIVA project gathering in Shankargarh-II block.",
        photo: "/images/natural-farming/jiva-project-samagam-banner.jpg",
        photoAlt: "Farmers and READS staff gathered with a banner at a JIVA farmer samagam",
      },
      {
        tag: "Bio-Formulations",
        t: "Indigenous Seed Treatment & Bio-Inputs",
        d: "Seed treatment and locally prepared bio-inputs with participating farmers.",
        photo: "/images/natural-farming/jiva-seed-bioinputs-treatment.jpg",
        photoAlt: "A farmer preparing seed treatment and bio-inputs beside a mustard field",
      },
      {
        tag: "Soil Ecology",
        t: "Soil Health & Plot Preparation",
        d: "Plot preparation for soil-health improvement and mixed cropping.",
        photo: "/images/natural-farming/jiva-regenerative-plot-preparation.jpg",
        photoAlt: "Farmers preparing raised beds on a regenerative natural farming plot",
      },
    ],
    training: {
      t: "Participatory Rural Appraisal",
      d: "Farmers in Jamhore and Bhuneshwarpur villages of Shankargarh block took part in a Participatory Rural Appraisal under the JIVA project (December 2024).",
      photo: "/images/work/participatory-mapping.jpg",
      photoAlt: "Villagers drawing a village map on the ground during a participatory planning exercise",
    },
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Agriculture", to: "/our-work/agriculture", photo: "/images/work/farmer-paddy-field.jpg", photoAlt: "A farmer standing in a ripening paddy field" },
      { t: "Horticulture", to: "/our-work/horticulture", photo: "/images/work/pear-harvest-pile.jpg", photoAlt: "A farmer beside a large pile of freshly harvested pears" },
      { t: "Water & Soil Conservation", to: "/our-work/water-soil-conservation", photo: "/images/work/trench-digging.jpg", photoAlt: "Villagers digging a soil and water conservation trench" },
    ],
  },
} as const;

// These pages use the supplied introductions and existing READS orchard and watershed records.
export const horticulturePage = {
  name: "Horticulture",
  eyebrow: "Sustainable Agriculture & Horticulture",
  title: "Growing Long-Term Livelihoods Through Orchards and Crop Diversity.",
  intro: "Horticulture is an important part of READS' work with rural and tribal households. Through WADI and related initiatives, farmers are supported to establish fruit orchards and combine perennial crops with suitable intercrops.",
  image: "/images/work/pear-harvest-pile.jpg",
  imageAlt: "A farmer beside a large pile of freshly harvested pears",
  focus: {
    title: "Supporting Horticultural Development.",
    intro: "Explore READS' work related to horticulture through verified initiatives, agricultural activities and community experiences.",
    photo: "/images/work/wadi-visit-group.jpg",
    photoAlt: "Farmers and READS team members in a young Wadi orchard",
    label: "Wadi Orchard Development",
    description: "READS' initiatives have introduced highly remunerative crops such as Mango, Cashew, Strawberry, Apple, Pears and Apple Ber in Jashpur, through WADI and related orchard initiatives.",
  },
  work: {
    title: "Growing Opportunities in Rural Communities.",
    intro: "READS' horticulture-related activities and community experiences, drawn from the organisation's orchard development work.",
    items: [
      { title: "Wadi Orchards", description: "Fruit-tree cultivation is part of READS' Wadi orchard development work with farming families.", photo: "/images/work/orchard-intercrop.jpg", photoAlt: "Fruit trees growing with vegetable intercrops on a Wadi plot" },
      { title: "Pear Cultivation", description: "Pear cultivation features in READS' published community experience from Pandrutoli, Jashpur.", photo: "/images/work/pear-crates.jpg", photoAlt: "A woman emptying harvested pears into crates" },
      { title: "Farming Communities", description: "READS' orchard work connects fruit cultivation with the livelihoods of tribal and smallholder farming families.", photo: "/images/work/mango-orchard-farmer.jpg", photoAlt: "A farmer holding mangoes in his Wadi orchard" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Agriculture", to: "/our-work/agriculture", photo: "/images/work/farmer-paddy-field.jpg", photoAlt: "A farmer standing in a ripening paddy field" },
      { t: "Natural Farming", to: "/our-work/natural-farming", photo: "/images/work/jiva-cabbage-rows.jpg", photoAlt: "Cabbage rows on a natural farming plot under the JIVA project" },
      { t: "Livelihood & Livestock", to: "/our-work/livelihood-livestock", photo: "/images/work/honey-produce.jpg", photoAlt: "A farmer showing jars of honey from his beehives" },
    ],
  },
} as const;

export const waterSoilConservationPage = {
  name: "Water & Soil Conservation",
  eyebrow: "Water, Soil & Climate Resilience",
  title: "Restoring Natural Resources and Strengthening Water Security.",
  intro: "READS works with communities to improve the management of soil and water resources. Watershed activities may include field-level planning, water harvesting, drainage-line treatment, farm ponds, check dams, contour measures and soil conservation structures.",
  image: "/images/work/trench-digging.jpg",
  imageAlt: "Villagers digging a soil and water conservation trench",
  focus: {
    title: "Conserving Our Natural Resources.",
    intro: "Explore READS' work related to water and soil conservation through verified initiatives, activities and community experiences.",
    photo: "/images/work/farm-pond.jpg",
    photoAlt: "A farm pond dug on a project plot",
    label: "Integrated Watershed Management",
    description: "READS has implemented NABARD-supported watershed development in the Maina–Laranga–Lodhena area of Jashpur district. Public project statistics list the Tora–Parasura watershed with 293 families and the Devsara–Jamhati watershed with 422 families.",
  },
  work: {
    title: "Towards Sustainable Natural Resource Management.",
    intro: "READS' water and soil conservation activities, shown through the organisation's own field photographs and watershed records.",
    items: [
      { title: "Soil & Moisture Conservation", description: "READS' watershed records describe contour trenches, farm ponds and boulder structures as part of soil and moisture conservation work.", photo: "/images/work/farm-bund.jpg", photoAlt: "An earthen farm bund built across a field" },
      { title: "Watershed Initiatives", description: "Maina–Laranga–Lodhena (Bagicha block), Tora–Parasura, and Devsara–Jamhati (Shankargarh block) watershed projects with NABARD.", photo: "/images/work/water-harvesting-structure.jpg", photoAlt: "A stepped water-harvesting structure in a watershed area" },
      { title: "Community Experiences", description: "READS' published stories share farming families' experiences of soil moisture management and watershed development.", photo: "/images/work/stone-check-structure.jpg", photoAlt: "A stone structure holding water in a field channel" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Climate Resilience", to: "/our-work/climate-resilience", photo: "/images/work/drone-wadi-plots.jpg", photoAlt: "Aerial view of Wadi orchard plots in a project village" },
      { t: "Agriculture", to: "/our-work/agriculture", photo: "/images/work/farmer-paddy-field.jpg", photoAlt: "A farmer standing in a ripening paddy field" },
      { t: "Natural Farming", to: "/our-work/natural-farming", photo: "/images/work/jiva-cabbage-rows.jpg", photoAlt: "Cabbage rows on a natural farming plot under the JIVA project" },
    ],
  },
} as const;

export const climateResiliencePage = {
  name: "Climate Resilience",
  eyebrow: "Water, Soil & Climate Resilience",
  title: "Helping Rural Households Adapt to Changing Conditions.",
  intro: "READS promotes practices that can help rural households manage climate-related risks. Depending on the project, this may include crop diversification, improved water management, soil-health practices, horticulture, mixed farming and local preparedness.",
  image: "/images/work/drone-wadi-plots.jpg",
  imageAlt: "Aerial view of Wadi orchard plots in a project village",
  focus: {
    title: "Supporting Climate-Resilient Communities.",
    intro: "Explore READS' work related to climate resilience through verified initiatives, activities and community experiences.",
    photo: "/images/work/hill-village-landscape.jpg",
    photoAlt: "Fields and thatched stores beneath forested hills",
    label: "Water, Soil & Farming Communities",
    description: "Crop diversification, improved water management, soil-health practices, horticulture and mixed farming form part of READS' project work with rural households.",
  },
  work: {
    title: "Strengthening Rural Resilience.",
    intro: "READS' work in water conservation, farming and natural resources, shown through its own field photographs and documented activities.",
    items: [
      { title: "Soil & Water Conservation", description: "READS' watershed activities include contour trenches, boulder structures and community farm ponds for soil and moisture conservation.", photo: "/images/work/stream-check.jpg", photoAlt: "Water flowing over a stone check structure in a stream" },
      { title: "Orchard & Crop Cultivation", description: "Wadi orchard development combines fruit trees with seasonal vegetable cultivation as part of READS' work with farming families.", photo: "/images/work/mango-intercrop-rows.jpg", photoAlt: "Mango trees with vegetable intercrops in a Wadi orchard" },
      { title: "Natural Farming", description: "The NABARD JIVA project in Shankargarh-II promoted locally prepared bio-inputs and improved farm management.", photo: "/images/work/jiva-intercrop-plot.jpg", photoAlt: "Farmers tending a natural farming plot" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Water & Soil Conservation", to: "/our-work/water-soil-conservation", photo: "/images/work/trench-digging.jpg", photoAlt: "Villagers digging a soil and water conservation trench" },
      { t: "Agriculture", to: "/our-work/agriculture", photo: "/images/work/farmer-paddy-field.jpg", photoAlt: "A farmer standing in a ripening paddy field" },
      { t: "Natural Farming", to: "/our-work/natural-farming", photo: "/images/work/jiva-cabbage-rows.jpg", photoAlt: "Cabbage rows on a natural farming plot under the JIVA project" },
    ],
  },
} as const;

export const womenEmpowermentPage = {
  name: "Women Empowerment",
  eyebrow: "Community Well-being & Livelihoods",
  title: "Strengthening Women's Collectives, Voice and Livelihoods.",
  intro: "READS works with women's groups and community institutions to expand participation in livelihood activities, skills development, savings and collective enterprise. Initiatives may include SHG strengthening, enterprise training, processing and packaging, kitchen gardens and access to financial or market services.",
  image: "/images/work/shg-women-group.jpg",
  imageAlt: "Members of a women's self-help group gathered together",
  focus: {
    title: "Supporting Women's Participation and Development.",
    intro: "Explore READS' work related to women empowerment through verified initiatives, women's groups and community activities.",
    photo: "/images/work/women-shg-banner.jpg",
    photoAlt: "Women's group members standing with their group banner",
    label: "Women's Collectives & Rural Livelihoods",
    description: "Under NABARD's Livelihood and Enterprise Development Programme for processing, packaging and marketing scented rice, 155 women from 14 SHGs across eight villages in Bagicha block were trained (completed March 2018).",
  },
  work: {
    title: "Creating Opportunities for Women.",
    intro: "Women's participation in farming, rural enterprises and community activities, drawn from READS' published work and authentic photographs.",
    items: [
      { title: "Women in Farming", description: "Women participate in orchard cultivation and seasonal vegetable farming. READS' published experiences include Sarita Bai's strawberry cultivation in Jashpur.", photo: "/images/work/woman-brinjal-harvest.jpg", photoAlt: "A woman farmer harvesting brinjal in her field" },
      { title: "Collectives & Rural Enterprises", description: "SHG strengthening, enterprise training, processing and packaging with women's groups.", photo: "/images/work/cashew-processing.jpg", photoAlt: "Women processing cashew nuts at a processing unit" },
      { title: "Participation in Rural Markets", description: "The NABARD Rural Haat at Bipatpur, Duldula block, was inaugurated on 12 March 2025 to promote rural livelihoods and local market access.", photo: "/images/work/rural-haat-market.jpg", photoAlt: "Sellers and buyers at a NABARD Rural Haat" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Livelihood & Livestock", to: "/our-work/livelihood-livestock", photo: "/images/work/honey-produce.jpg", photoAlt: "A farmer showing jars of honey from his beehives" },
      { t: "Health & Nutrition", to: "/our-work/health-nutrition", photo: "/images/work/health-camp-checkup.jpg", photoAlt: "A health worker examining villagers at a health camp" },
      { t: "Institution Building", to: "/our-work/institution-building", photo: "/images/work/village-meeting-hall.jpg", photoAlt: "Villagers seated for a meeting in a community hall" },
    ],
  },
} as const;

export const livelihoodLivestockPage = {
  name: "Livelihood & Livestock",
  eyebrow: "Community Well-being & Livelihoods",
  title: "Building Diverse and Sustainable Household Livelihoods.",
  intro: "READS supports livelihood options that respond to local resources, household interests and market opportunities. Depending on the project, activities may include livestock rearing, beekeeping, vegetable cultivation, small enterprises, processing and skills training.",
  image: "/images/work/honey-produce.jpg",
  imageAlt: "A farmer showing jars of honey from his beehives",
  focus: {
    title: "Supporting Rural Livelihoods.",
    intro: "Explore READS' work related to livelihood and livestock through verified initiatives, activities and community experiences.",
    photo: "/images/work/beehive-boxes.jpg",
    photoAlt: "Beehive boxes placed in a farmer's orchard",
    label: "Rural Enterprises & Household Income",
    description: "A beekeeping initiative in Manora block, supported through the District Mineral Foundation in collaboration with IIT Bombay, involved 50 beekeepers across nine villages, with 100 honeybee colonies distributed in September 2023.",
  },
  work: {
    title: "Supporting Livelihood Opportunities.",
    intro: "READS' livelihood activities, drawn from its documented initiatives and its own field photographs.",
    items: [
      { title: "Beekeeping – Manora", description: "50 beekeepers across nine villages; 100 honeybee colonies distributed in September 2023 (DMF with IIT Bombay).", photo: "/images/work/bee-frame.jpg", photoAlt: "Bees on a honeycomb frame during beekeeping training" },
      { title: "Scented Rice Enterprise (LEDP)", description: "Processing, packaging and marketing of scented rice by 155 women from 14 SHGs in Bagicha block, with NABARD support (completed March 2018).", photo: "/images/work/processing-unit.jpg", photoAlt: "A small rural processing unit with milling machines" },
      { title: "Rural Haat – Bipatpur", description: "The NABARD Rural Haat at Bipatpur, Duldula block, Jashpur, was inaugurated on 12 March 2025.", photo: "/images/work/rural-haat-gate.jpg", photoAlt: "Visitors entering a newly built Rural Haat" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Women Empowerment", to: "/our-work/women-empowerment", photo: "/images/work/shg-women-group.jpg", photoAlt: "Members of a women's self-help group gathered together" },
      { t: "Health & Nutrition", to: "/our-work/health-nutrition", photo: "/images/work/health-camp-checkup.jpg", photoAlt: "A health worker examining villagers at a health camp" },
      { t: "Agriculture", to: "/our-work/agriculture", photo: "/images/work/farmer-paddy-field.jpg", photoAlt: "A farmer standing in a ripening paddy field" },
    ],
  },
} as const;

export const healthNutritionPage = {
  name: "Health & Nutrition",
  eyebrow: "Community Well-being & Livelihoods",
  title: "Supporting Health Awareness and Better Household Nutrition.",
  intro: "READS' health and nutrition initiatives focus on awareness, community engagement and practical household-level action. Activities may include nutrition awareness sessions, health camps and kitchen garden promotion.",
  image: "/images/work/health-camp-checkup.jpg",
  imageAlt: "A health worker examining villagers at a health camp",
  focus: {
    title: "Supporting Community Health and Nutrition.",
    intro: "Explore READS' work related to health and nutrition through verified initiatives, activities and community experiences.",
    photo: "/images/work/kuposhan-awareness.jpg",
    photoAlt: "Villagers with a Kuposhan Se Bachaav project banner",
    label: "Kuposhan Se Bachav",
    description: "READS has implemented community health and nutrition activities in tribal villages of Manora block with NABFOUNDATION support, including awareness sessions, health camps and kitchen garden support to women-led households. The latest baseline records 640 family baselines across 10 villages and 300 selected beneficiaries.",
  },
  work: {
    title: "Promoting Health and Well-being.",
    intro: "READS' health and nutrition activities, drawn from its documented initiatives and its own field photographs.",
    items: [
      { title: "Kitchen Gardens", description: "Kitchen garden support to women-led households under Kuposhan Se Bachav; vegetable seeds were distributed at the Chhatori village awareness camp (September 2024).", photo: "/images/work/kitchen-garden.jpg", photoAlt: "A beneficiary standing in her household kitchen garden surrounded by rows of vegetables" },
      { title: "Health Camps", description: "Health camps at Kandora village (26 October 2024, 90+ villagers) and Saila village, Manora block (22 March 2025).", photo: "/images/work/health-camp-medicines.jpg", photoAlt: "Medicines laid out at a village health camp" },
      { title: "Health Awareness", description: "A health awareness camp in Chhatori village reached over 70 villagers on monsoon health issues.", photo: "/images/work/nutrition-session.jpg", photoAlt: "Villagers seated for a health and nutrition awareness session" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Women Empowerment", to: "/our-work/women-empowerment", photo: "/images/work/shg-women-group.jpg", photoAlt: "Members of a women's self-help group gathered together" },
      { t: "Livelihood & Livestock", to: "/our-work/livelihood-livestock", photo: "/images/work/honey-produce.jpg", photoAlt: "A farmer showing jars of honey from his beehives" },
      { t: "Rural Development & Advocacy", to: "/our-work/rural-development-advocacy", photo: "/images/work/community-gathering.jpg", photoAlt: "A large community gathering on open ground" },
    ],
  },
} as const;

// FPO & Market Linkages page. Facts are taken from READS' own published information elsewhere in this file.
export const fpoMarketLinkagesPage = {
  name: "FPO & Market Linkages",
  eyebrow: "Markets, Institutions & Rural Development",
  title: "Connecting Farmers With Collective Enterprise and Markets.",
  intro: "READS supports farmer collectives and producer organisations to strengthen aggregation, enterprise management and market access. Activities may include governance support, business planning, input and output aggregation, value addition, buyer engagement and market information.",
  image: "/images/work/jackfruit-mela-stall.jpg",
  imageAlt: "FPO members presenting jackfruit at the Kathal Mela 2025",
  focus: {
    title: "Strengthening Farmer Organisations and Market Connections.",
    intro: "Explore READS' work related to FPOs and market linkages through verified initiatives, activities and community experiences.",
    photo: "/images/work/mela-fpo-stall.jpg",
    photoAlt: "An FPO stall with local products at an exhibition",
    label: "Farmer Producer Organisations",
    description: "Public records list Harit Kranti Adivasi Sahkari Samiti Maryadit, Bagicha and Hariyali Adivasi Sahkari Samiti Maryadit, Farsabahar, with historical member counts of 1,007 and 523. Recent organisational updates also refer to Harit Jashpur and Harit Pratappur.",
  },
  work: {
    title: "Supporting Farmers and Market Linkages.",
    intro: "READS' FPO and market activities, drawn from its documented initiatives and its own field photographs.",
    items: [
      { title: "Harit Kranti Adivasi Sahkari Samiti Maryadit", description: "The NABARD-supported Bagicha FPO showcased its activities and products at NABARD's 44th Foundation Day exhibition in Raipur (July 2025).", photo: "/images/work/grameen-bharat-mela.jpg", photoAlt: "An organic products stall at an exhibition" },
      { title: "Harit Pratappur FPO", description: "The Harit Pratappur Adiwasi Sahkari Samiti FPO was inaugurated on 23 June 2025.", photo: "/images/work/seed-centre-women.jpg", photoAlt: "Members of a tribal cooperative outside their centre" },
      { title: "NABARD Rural Haat – Bipatpur", description: "Inaugurated on 12 March 2025 at Bipatpur village, Duldula block, Jashpur, by Dr. Gyanendra Mani, Chief General Manager of NABARD.", photo: "/images/work/rural-haat-market.jpg", photoAlt: "Sellers and buyers at a NABARD Rural Haat" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Agriculture", to: "/our-work/agriculture", photo: "/images/work/farmer-paddy-field.jpg", photoAlt: "A farmer standing in a ripening paddy field" },
      { t: "Institution Building", to: "/our-work/institution-building", photo: "/images/work/village-meeting-hall.jpg", photoAlt: "Villagers seated for a meeting in a community hall" },
      { t: "Livelihood & Livestock", to: "/our-work/livelihood-livestock", photo: "/images/work/honey-produce.jpg", photoAlt: "A farmer showing jars of honey from his beehives" },
    ],
  },
} as const;

// Institution Building page. Facts are taken from READS' own published information elsewhere in this file.
export const institutionBuildingPage = {
  name: "Institution Building",
  eyebrow: "Markets, Institutions & Rural Development",
  title: "Strengthening Community Organisations for Local Action.",
  intro: "Strong local institutions help communities plan, manage and sustain development activities. READS supports groups and institutions through training, governance processes, record-keeping, financial literacy, participation and linkages with public and development programmes.",
  image: "/images/work/village-meeting-hall.jpg",
  imageAlt: "Villagers seated for a meeting in a community hall",
  focus: {
    title: "Strengthening Community Institutions.",
    intro: "Explore READS' work related to institution building through verified initiatives, activities and community experiences.",
    photo: "/images/work/training-banner-group.jpg",
    photoAlt: "Villagers gathered with a training programme banner",
    label: "Self-Help Groups & Village Institutions",
    description: "READS supports groups and institutions — SHGs, farmer groups and producer organisations — through training, governance processes, record-keeping, financial literacy and linkages with public and development programmes.",
  },
  work: {
    title: "Building Strong Foundations for Community Development.",
    intro: "READS' institution-building activities, drawn from its documented initiatives and its own field photographs.",
    items: [
      { title: "Women's Self-Help Groups", description: "1,000+ Self-Help Groups, as instructed by READS for the updated website.", photo: "/images/work/shg-training-session.jpg", photoAlt: "Women attending a self-help group training session" },
      { title: "Farmer Collectives", description: "Farmer producer organisations including Harit Kranti (Bagicha), Hariyali (Farsabahar) and Harit Pratappur.", photo: "/images/work/village-courtyard-meeting.jpg", photoAlt: "Farmers meeting in a village courtyard" },
      { title: "Participatory Planning", description: "Community participation in identifying needs, planning activities and reviewing progress, such as the JIVA Participatory Rural Appraisal in Shankargarh block.", photo: "/images/work/participatory-mapping.jpg", photoAlt: "Villagers drawing a village map on the ground" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Women Empowerment", to: "/our-work/women-empowerment", photo: "/images/work/shg-women-group.jpg", photoAlt: "Members of a women's self-help group gathered together" },
      { t: "FPO & Market Linkages", to: "/our-work/fpo-market-linkages", photo: "/images/work/jackfruit-mela-stall.jpg", photoAlt: "FPO members presenting jackfruit at the Kathal Mela 2025" },
      { t: "Rural Development & Advocacy", to: "/our-work/rural-development-advocacy", photo: "/images/work/community-gathering.jpg", photoAlt: "A large community gathering on open ground" },
    ],
  },
} as const;

// Rural Development & Advocacy page. Facts are taken from READS' own published information elsewhere in this file;
// no advocacy campaigns, outcomes or partners are added beyond what READS has published.
export const ruralDevelopmentAdvocacyPage = {
  name: "Rural Development & Advocacy",
  eyebrow: "Markets, Institutions & Rural Development",
  title: "Bringing Community Priorities Into Local Development Processes.",
  intro: "READS works with rural communities and local stakeholders to identify development priorities and strengthen access to relevant schemes, services and institutions. This work may include awareness, community planning, convergence, stakeholder dialogue and documentation of local issues.",
  image: "/images/work/community-gathering.jpg",
  imageAlt: "A large community gathering on open ground",
  imagePosition: "center 72%",
  focus: {
    title: "Supporting Inclusive Rural Development.",
    intro: "Explore READS' work related to rural development and advocacy through verified initiatives, activities and community experiences.",
    photo: "/images/work/field-visit-officials.jpg",
    photoAlt: "Officials, farmers and READS team on a field visit",
    label: "Communities, Panchayats & Partners",
    description: "In partnership with government schemes like MGNREGA and WADI, READS works with rural communities. Prior to READS' interventions, the region grappled with poverty, distress migration and indebtedness.",
  },
  work: {
    title: "Working Towards Stronger Rural Communities.",
    intro: "READS' rural development and community participation activities, drawn from its documented work and its own field photographs.",
    items: [
      { title: "Community Planning", description: "Awareness, community planning and documentation of local issues with rural communities.", photo: "/images/work/community-planning.jpg", photoAlt: "A large community planning meeting with villagers seated in a circle on open ground" },
      { title: "Convergence With Schemes", description: "Partnership with government schemes like MGNREGA and WADI, and the Chhattisgarh State Government's CSSDA farmer training.", photo: "/images/natural-farming/jiva-project-samagam-banner.jpg", photoAlt: "Farmers and READS team members holding a NABARD JIVA training banner in Shankargarh" },
      { title: "Reaching Rural Communities", description: "20,500+ families supported across 505 villages in 13 blocks of Jashpur, Balrampur & Surajpur.", photo: "/images/work/orchard-visit.jpg", photoAlt: "READS team and visitors in a fruit orchard" },
    ],
  },
  related: {
    title: "Explore Related Focus Areas.",
    areas: [
      { t: "Institution Building", to: "/our-work/institution-building", photo: "/images/work/village-meeting-hall.jpg", photoAlt: "Villagers seated for a meeting in a community hall" },
      { t: "FPO & Market Linkages", to: "/our-work/fpo-market-linkages", photo: "/images/work/jackfruit-mela-stall.jpg", photoAlt: "FPO members presenting jackfruit at the Kathal Mela 2025" },
      { t: "Women Empowerment", to: "/our-work/women-empowerment", photo: "/images/work/shg-women-group.jpg", photoAlt: "Members of a women's self-help group gathered together" },
    ],
  },
} as const;

export const initiatives = [
  {
    t: "NABARD Tribal Development Fund – Bagicha–Manora / PVTG",
    area: "Horticulture",
    areaSlug: "horticulture",
    photo: "/images/work/drone-wadi-plots.jpg",
    photoAlt: "Aerial view of Wadi orchard plots in a project village",
    d: "Orchard-based farming, livestock development and sustainable livelihood opportunities for tribal households in Bagicha and Manora blocks, including Particularly Vulnerable Tribal Groups. Target: 300 tribal families across 11 villages, including 100 PVTG families, over five years.",
  },
  {
    t: "Watershed Development – Maina–Laranga–Lodhena, Tora–Parasura & Devsara–Jamhati",
    area: "Water & Soil Conservation",
    areaSlug: "water-and-soil-conservation",
    photo: "/images/stories/ramprasad-ram-nabard-wdp.jpg",
    photoAlt: "Villagers digging soil and water conservation trenches on farmland",
    d: "Working with communities to conserve soil and water through watershed planning, water-harvesting structures and improved land management, with NABARD support. Public project statistics list Tora–Parasura with 293 families and Devsara–Jamhati with 422 families.",
  },
  {
    t: "Natural Farming – NABARD JIVA, Shankargarh-II",
    area: "Natural Farming",
    areaSlug: "natural-farming",
    photo: "/images/natural-farming/jiva-natural-farming-field.jpg",
    photoAlt: "A farmer standing in a green natural farming field",
    d: "Promoting locally prepared bio-inputs, indigenous practices and resource-efficient farming among participating farmers in Shankargarh-II block, Balrampur district. Completed on 30 June 2026.",
  },
  {
    t: "FPOs & Market Linkages",
    area: "FPO & Market Linkages",
    areaSlug: "fpo-and-market-linkages",
    photo: "/images/stories/harit-kranti-fpo-success-story.jpg",
    photoAlt: "Farmer producer organisation members at a stall displaying packaged local produce",
    d: "Supporting farmer collectives to aggregate produce, improve enterprise capacity and connect members with markets — including Harit Kranti (Bagicha), Hariyali (Farsabahar), Harit Jashpur and Harit Pratappur.",
  },
  {
    t: "Beekeeping – Manora",
    area: "Livelihood & Livestock",
    areaSlug: "livelihood-and-livestock",
    photo: "/images/beekeeping/beekeeping-programme-2.jpg",
    photoAlt: "A participant holding a honeycomb frame above a beehive box",
    d: "Supported through the District Mineral Foundation in collaboration with IIT Bombay: 50 beekeepers across nine villages, with 100 honeybee colonies distributed in September 2023.",
  },
  {
    t: "Kuposhan Se Bachav – Health and Nutrition",
    area: "Health & Nutrition",
    areaSlug: "health-and-nutrition",
    photo: "/images/work/health-camp-checkup.jpg",
    photoAlt: "A health worker examining villagers at a Kuposhan Se Bachaav health camp",
    d: "Community health and nutrition activities in tribal villages of Manora block with NABFOUNDATION support — awareness sessions, health camps and kitchen garden support. Baseline: 640 families across 10 villages and 300 selected beneficiaries.",
  },
] as const;

// Key Initiatives page. Initiatives come from `initiatives` above; stories from `stories` below.
export const keyInitiativesPage = {
  eyebrow: "Our Work in Action",
  title: "Key Initiatives. Collective Progress.",
  intro: "Every project below is shown with its location, partner and status, as recorded in READS' project reports.",
  image: "/images/hero/hero-slide-4-harvest.jpg",
  imageAlt: "A woman carrying a crate of harvested produce beside paddy fields",
  featured: {
    title: "Initiatives Creating Opportunities.",
    intro: "Six READS projects, each shown with the focus area it belongs to.",
  },
  areas: {
    title: "Connected Efforts. Shared Vision.",
    intro: "Every initiative sits within one of READS' four pillars. Open any focus area to see its own page.",
  },
  stories: {
    title: "Stories Behind the Initiatives.",
    intro: "Experiences shared by farming families and collectives READS works alongside.",
    slugs: ["success-against-all-odds-a-tribal-farmer-s-story", "empowering-tribal-farmers-the-haritkranti-fpo-success-story", "a-journey-of-resilience-transforming-lives-through-nabard-wdp"],
  },
} as const;


// Selected Programme Milestones. Only documented, verified milestones supported by READS project records.
export const timeline = [
  {
    year: "2012–2018",
    d: "NABARD-supported Bagicha II WADI project, covering six villages and 500 beneficiaries.",
  },
  {
    year: "March 2015",
    d: "Harit Kranti FPO sanctioned with NABARD/PODF support.",
  },
  {
    year: "March 2025",
    d: "NABARD-supported Rural Haat inaugurated at Bipatpur, Jashpur, with READS facilitating the initiative.",
  },
  {
    year: "2025–2026",
    d: "Documented activities include watershed management, tribal livelihoods, farm development and water conservation.",
  },
];

export const strategicInitiatives = [
  { t: "Tribal Development Fund – WADI", d: "Supporting tribal households through orchard-based farming, intercrops, natural resource management and livelihood diversification." },
  { t: "Watershed Development", d: "Working with communities to conserve soil and water through watershed planning, water-harvesting structures and improved land management." },
  { t: "Natural Farming – JIVA", d: "Promoting locally prepared bio-inputs, indigenous practices and resource-efficient farming among participating farmers in the project area." },
  { t: "Women's Livelihoods & Nutrition", d: "Strengthening women's participation through kitchen gardens, awareness, collectives and livelihood opportunities." },
  { t: "FPOs & Market Linkages", d: "Supporting farmer collectives to aggregate produce, improve enterprise capacity and connect members with markets." },
];

export { type Story, stories } from "./reads-stories";

// Working Committee, names and roles as published on readsorg.com/workingcommittee.
export const committee = [
  { name: "Rajesh Kumar Gupta", role: "President", group: "Office Bearers", note: "" },
  { name: "Ravi Singh", role: "Vice-President", group: "Office Bearers", note: "" },
  { name: "Manoj Kumar", role: "Secretary", group: "Office Bearers", note: "" },
  { name: "Arshi Hanfi", role: "Joint Secretary", group: "Office Bearers", note: "" },
  { name: "Goverdhan Hota", role: "Treasurer", group: "Office Bearers", note: "" },
  { name: "Rajeshwar Saahu", role: "Member", group: "Members", note: "" },
  { name: "Priya Ali", role: "Member", group: "Members", note: "" },
];

// Partner names from the content document (section 6.4). Descriptions name only the
// project or activity recorded on readsorg.com; partners without a recorded project carry none.
export const partners: { img: string; n: string; d: string; logo: string; noLogo?: boolean }[] = [
  { img: "nabard", n: "NABARD", logo: "/images/partners/nabard.png", d: "Tribal Development Fund (WADI), watershed development, JIVA natural farming, LEDP and the Bipatpur Rural Haat." },
  { img: "nab-foundation", n: "NABFOUNDATION", logo: "/images/partners/nab-foundation.png", d: "Kuposhan Se Bachav health and nutrition project, Manora block." },
  { img: "iit-bombay", n: "IIT Bombay", logo: "/images/partners/iit-bombay.png", d: "Beekeeping project in Manora block, with the District Mineral Foundation." },
  { img: "chhattisgarh-govt", n: "Government of Chhattisgarh", logo: "/images/partners/chhattisgarh-govt.png", d: "Farmer training through the Comprehensive Skill Development Scheme for Agriculture (CSSDA)." },
  { img: "unicef", n: "UNICEF", logo: "/images/partners/unicef.png", d: "" },
  { img: "giz", n: "GIZ", logo: "/images/partners/giz-india.jpg", d: "" },
  { img: "iit-roorkee", n: "IIT Roorkee", logo: "/images/partners/iit-roorkee.png", d: "" },
  { img: "azim-premji", n: "Azim Premji Foundation", logo: "/images/partners/azim-premji.jpeg", d: "" },
];

/**
 * Secondary navigation on the About Us landing page. Our Members sits second and,
 * with Our Partners, opens its own dedicated page; the rest are sections on About Us.
 */
export const aboutSections: SectionNavItem[] = [
  { label: "Who We Are", hash: "who-we-are" },
  { label: "Our Members", to: "/members", spy: "members" },
  { label: "Vision & Mission", hash: "vision-mission" },
  { label: "Selected Milestones", hash: "milestones" },
  { label: "Our Partners", to: "/partners", spy: "partners" },
];

/**
 * The same About Us items as seen from the Our Members and Our Partners pages:
 * sections lead back to About Us, and each dedicated page stays lit on itself.
 */
export const aboutPageLinks: SectionNavItem[] = aboutSections.map((s) =>
  s.to ? s : { label: s.label, to: "/about", ...(s.hash ? { hash: s.hash } : {}) },
);

export const aboutPage = {
  introduction: {
    eyebrow: "About READS",
    titleLead: "About",
    titleAccent: "Us.",
    intro: "READS, a registered NGO under the Chhattisgarh Societies Act, has been dedicated to uplifting communities across Northern Chhattisgarh for over a decade.",
    marker: "Jashpur · Northern Chhattisgarh",
  },
  identity: {
    eyebrow: "About Us",
    title: "Rural Education and Development Society.",
    intro: "READS, a registered NGO under the Chhattisgarh Societies Act, has been dedicated to uplifting communities across Northern Chhattisgarh for over a decade. Operating in 505 villages spanning 13 blocks across three districts (Jashpur, Balrampur & Surajpur), READS focuses on various sectors including agriculture, horticulture, women empowerment, water conservation, and institution-building.",
    more: [
      "In partnership with government schemes like MGNREGA and WADI, READS has significantly impacted the lives of over 20,500 families supported and 1,000+ Self-Help Groups (SHGs). Notably, the majority of farmers engaged with READS are from Scheduled Tribes, often characterized as small and marginal landholders.",
      "Prior to READS' interventions, the region grappled with poverty, distress migration, and indebtedness. However, through strategic efforts, it has transformed into a promising hub for diverse agricultural and horticultural products. READS' initiatives have been instrumental in this transformation, particularly in the introduction of highly remunerative crops such as Mango, Cashew, Strawberry, Apple, Pears and Apple Ber in Jashpur.",
      "Moreover, READS facilitates the scaling up of tomato and chilli cultivation by offering comprehensive support to farmers. Through the Comprehensive Skill Development Scheme for Agriculture (CSSDA) of the Chhattisgarh State Government, READS has trained over 2,000 farmers, enhancing their agricultural practices and boosting their incomes. To ensure farmers benefit fully from their produce, READS has established post-processing facilities for scented rice and cashew in Jashpur. These facilities not only add value to the products but also enable farmers to command higher prices, thereby improving their economic status.",
      "Overall, READS' multifaceted approach, spanning agriculture, horticulture, women empowerment, and more, has not only uplifted communities but also contributed to the economic resilience of the region. By empowering farmers with knowledge, skills, and access to resources, READS continues to pave the way for sustainable development and prosperity in Northern Chhattisgarh.",
    ],
    photos: [
      { src: "/images/farmers/women-farmer-orchard.jpg", alt: "A farmer standing among vegetable crops" },
      { src: "/images/farmers/farmer-couple-field.jpg", alt: "A tribal farming couple standing in their flourishing intercropped field" },
      { src: "/images/farmers/farmer-couple-harvest.jpg", alt: "A smiling farming couple carrying a harvest basket of fresh pears" },
    ],
    timelineTitle: "Selected Programme Milestones",
  },
  vision: {
    eyebrow: "Vision & Mission",
    title: "Empowered Communities. A Sustainable Future.",
    vision: "Our vision is to create a world where communities are empowered to create sustainable and resilient societies that thrive in harmony with nature.",
    mission: "Our mission is to promote sustainable development practices through community empowerment and collective action. We work towards building a sustainable future for all.",
  },
  members: {
    eyebrow: "Our Members",
    title: "Leadership Rooted in Community Development.",
    intro: "READS is guided by its governing body and management team. The organisation's leadership provides institutional direction, oversight and support for programmes implemented with rural communities.",
    cta: "Meet the members",
    allCta: "Meet all members",
    to: "/members",
    leadersTitle: "Office Bearers",
  },
  partners: {
    eyebrow: "Our Partners",
    title: "Working Together for Stronger Rural Communities.",
    intro: "Partnerships help connect community priorities with technical knowledge, programme resources and institutional support. READS works with development agencies, public institutions and other stakeholders to implement initiatives that respond to local needs.",
    cta: "All partners",
    to: "/partners",
  },
} as const;

export const newsIntroduction = {
  eyebrow: "News & Events",
  title: "What's Happening at",
  intro: "News and events, project reports, field activities and stories from the communities READS works alongside.",
  image: "/images/hero/hero-slide-5-community.jpg",
  imageAlt: "Community members gathered in an open field in a READS project village",
};



export const youtubeChannel = "https://www.youtube.com/@readsjash/videos";

/** The eight resource categories, in the order and wording READS supplied. */
export const resourceCategories = [
  { key: "reports", n: "01", t: "Reports", d: "Organisational reports and publications." },
  { key: "annual", n: "02", t: "Annual Reports", d: "READS annual reports and yearly publications." },
  { key: "financial", n: "03", t: "Financial Reports", d: "Financial statements and related financial documents." },
  { key: "gallery", n: "04", t: "Gallery", d: "A collection of photographs from READS activities and community work." },
  { key: "photos", n: "05", t: "Photos", d: "Photographs documenting READS initiatives and activities." },
  { key: "videos", n: "06", t: "Videos", d: "Video content featuring READS activities and community work." },
  { key: "learning", n: "07", t: "Learning Materials", d: "Educational and learning resources." },
  { key: "stats", n: "08", t: "Project Statistics", d: "Available project-related data and statistics." },
] as const;

export type ResourceCategoryKey = (typeof resourceCategories)[number]["key"];

/**
 * The Resources library is browsed in three groups. A group's key may equal one of its
 * own categories ("reports", "gallery"); as a filter that key always means the whole group.
 * `subs` are the finer tags shown once a group is chosen (and in the Resources menu).
 */
export const resourceGroups = [
  { key: "reports", t: "Reports", all: "All reports", cats: ["reports", "annual", "financial"], subs: ["annual", "financial"] },
  { key: "gallery", t: "Gallery", all: "Whole gallery", cats: ["gallery", "photos", "videos"], subs: ["photos", "videos"] },
  { key: "learning-data", t: "Learning & Data", all: "All learning & data", cats: ["learning", "stats"], subs: ["learning", "stats"] },
] as const satisfies readonly {
  key: string;
  t: string;
  all: string;
  cats: readonly ResourceCategoryKey[];
  subs: readonly ResourceCategoryKey[];
}[];

export type ResourceGroup = (typeof resourceGroups)[number];
export type ResourceFilter = ResourceGroup["key"] | ResourceCategoryKey;

/** The group a filter belongs to (a group key, or one of its categories). */
export function resourceGroupOf(filter: ResourceFilter): ResourceGroup | undefined {
  return (
    resourceGroups.find((g) => g.key === filter) ??
    resourceGroups.find((g) => (g.cats as readonly string[]).includes(filter))
  );
}

/** Which categories a filter shows: a whole group, or just the one category. */
export function resourceFilterCats(filter: ResourceFilter): readonly ResourceCategoryKey[] {
  return resourceGroups.find((g) => g.key === filter)?.cats ?? [filter as ResourceCategoryKey];
}

export function isResourceFilter(v: unknown): v is ResourceFilter {
  return (
    typeof v === "string" &&
    (resourceGroups.some((g) => g.key === v) || resourceCategories.some((c) => c.key === v))
  );
}

export type ResourceItem = {
  id: string;
  cat: ResourceCategoryKey;
  title: string;
  d: string;
  /** Media/document type shown on the card, e.g. "PDF", "Video", "Photo album". */
  type: string;
  /** Extra facts about the file: pages, size, duration. */
  meta?: string;
  /** Publication date (ISO) — only when the source states one. */
  date?: string;
  /** Period the document covers, e.g. "2023-24". */
  period?: string;
  thumb?: string;
  /** Opens in a new tab (PDF or external page). */
  href?: string;
  /** Direct file download. */
  download?: string;
  youtubeId?: string;
  source?: string;
  images?: { src: string; alt: string }[];
};

/**
 * Every genuine READS resource. Never add an entry without a real file or link behind it.
 * Video titles, dates and durations come from the READS JASHPUR YouTube channel.
 */
export const resourceItems: ResourceItem[] = [
  {
    id: "annual-2023-24",
    cat: "annual",
    title: "Annual Report 2023-24",
    d: "READS annual report for 2023-24, including the organisational structure and working committee.",
    type: "PDF",
    meta: "31 pages · 7.1 MB",
    period: "2023-24",
    thumb: "/images/reports/annual-report-2023-24-cover.jpg",
    href: "/reports/reads-annual-report-2023-24.pdf",
    download: "/reports/reads-annual-report-2023-24.pdf",
  },
  {
    id: "audit-2025-26",
    cat: "financial",
    title: "Financial Report",
    d: "READS financial report for the financial year 2025-26.",
    type: "PDF",
    meta: "12 pages · 4.5 MB",
    period: "2025-26",
    thumb: "/images/reports/audit-report-2025-26-cover.jpg",
    href: "/reports/reads-audit-report-2025-26.pdf",
    download: "/reports/reads-audit-report-2025-26.pdf",
  },

  {
    id: "album-field-photos",
    cat: "gallery",
    title: "Field & Farm Photographs",
    d: "Farmers, crops, orchards and village life across READS project areas.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/field-photos/field-photos-01.jpg",
    images: [
      { src: "/images/gallery/field-photos/field-photos-01.jpg", alt: "Field & Farm Photographs — photo 1" },
      { src: "/images/gallery/field-photos/field-photos-02.jpg", alt: "Field & Farm Photographs — photo 2" },
      { src: "/images/gallery/field-photos/field-photos-03.jpg", alt: "Field & Farm Photographs — photo 3" },
      { src: "/images/gallery/field-photos/field-photos-04.jpg", alt: "Field & Farm Photographs — photo 4" },
      { src: "/images/gallery/field-photos/field-photos-05.jpg", alt: "Field & Farm Photographs — photo 5" },
      { src: "/images/gallery/field-photos/field-photos-06.jpg", alt: "Field & Farm Photographs — photo 6" },
      { src: "/images/gallery/field-photos/field-photos-07.jpg", alt: "Field & Farm Photographs — photo 7" },
      { src: "/images/gallery/field-photos/field-photos-08.jpg", alt: "Field & Farm Photographs — photo 8" },
      { src: "/images/gallery/field-photos/field-photos-09.jpg", alt: "Field & Farm Photographs — photo 9" },
      { src: "/images/gallery/field-photos/field-photos-10.jpg", alt: "Field & Farm Photographs — photo 10" },
      { src: "/images/gallery/field-photos/field-photos-11.jpg", alt: "Field & Farm Photographs — photo 11" },
      { src: "/images/gallery/field-photos/field-photos-12.jpg", alt: "Field & Farm Photographs — photo 12" },
    ],
  },
  {
    id: "album-aerial",
    cat: "gallery",
    title: "Aerial Views of Wadi Plots",
    d: "Drone views of Wadi orchard plots and solar-powered irrigation.",
    type: "Photo album",
    meta: "5 photos",
    thumb: "/images/gallery/aerial/aerial-01.jpg",
    images: [
      { src: "/images/gallery/aerial/aerial-01.jpg", alt: "Aerial Views of Wadi Plots — photo 1" },
      { src: "/images/gallery/aerial/aerial-02.jpg", alt: "Aerial Views of Wadi Plots — photo 2" },
      { src: "/images/gallery/aerial/aerial-03.jpg", alt: "Aerial Views of Wadi Plots — photo 3" },
      { src: "/images/gallery/aerial/aerial-04.jpg", alt: "Aerial Views of Wadi Plots — photo 4" },
      { src: "/images/gallery/aerial/aerial-05.jpg", alt: "Aerial Views of Wadi Plots — photo 5" },
    ],
  },
  {
    id: "album-wadi-jashpur-manora",
    cat: "gallery",
    title: "Jashpur–Manora TDF Wadi",
    d: "Orchard plots, intercrops and field visits under the NABARD Tribal Development Fund Wadi project in Jashpur and Manora.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-01.jpg",
    images: [
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-01.jpg", alt: "Jashpur–Manora TDF Wadi — photo 1" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-02.jpg", alt: "Jashpur–Manora TDF Wadi — photo 2" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-03.jpg", alt: "Jashpur–Manora TDF Wadi — photo 3" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-04.jpg", alt: "Jashpur–Manora TDF Wadi — photo 4" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-05.jpg", alt: "Jashpur–Manora TDF Wadi — photo 5" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-06.jpg", alt: "Jashpur–Manora TDF Wadi — photo 6" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-07.jpg", alt: "Jashpur–Manora TDF Wadi — photo 7" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-08.jpg", alt: "Jashpur–Manora TDF Wadi — photo 8" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-09.jpg", alt: "Jashpur–Manora TDF Wadi — photo 9" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-10.jpg", alt: "Jashpur–Manora TDF Wadi — photo 10" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-11.jpg", alt: "Jashpur–Manora TDF Wadi — photo 11" },
      { src: "/images/gallery/wadi-jashpur-manora/wadi-jashpur-manora-12.jpg", alt: "Jashpur–Manora TDF Wadi — photo 12" },
    ],
  },
  {
    id: "album-wadi-pratappur",
    cat: "gallery",
    title: "Pratappur TDF Wadi",
    d: "Wadi orchard development and field visits in Pratappur.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/wadi-pratappur/wadi-pratappur-01.jpg",
    images: [
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-01.jpg", alt: "Pratappur TDF Wadi — photo 1" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-02.jpg", alt: "Pratappur TDF Wadi — photo 2" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-03.jpg", alt: "Pratappur TDF Wadi — photo 3" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-04.jpg", alt: "Pratappur TDF Wadi — photo 4" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-05.jpg", alt: "Pratappur TDF Wadi — photo 5" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-06.jpg", alt: "Pratappur TDF Wadi — photo 6" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-07.jpg", alt: "Pratappur TDF Wadi — photo 7" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-08.jpg", alt: "Pratappur TDF Wadi — photo 8" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-09.jpg", alt: "Pratappur TDF Wadi — photo 9" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-10.jpg", alt: "Pratappur TDF Wadi — photo 10" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-11.jpg", alt: "Pratappur TDF Wadi — photo 11" },
      { src: "/images/gallery/wadi-pratappur/wadi-pratappur-12.jpg", alt: "Pratappur TDF Wadi — photo 12" },
    ],
  },
  {
    id: "album-wadi-premnagar",
    cat: "gallery",
    title: "Premnagar TDF Wadi",
    d: "Wadi orchard plots, meetings and field visits in Premnagar.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/wadi-premnagar/wadi-premnagar-01.jpg",
    images: [
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-01.jpg", alt: "Premnagar TDF Wadi — photo 1" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-02.jpg", alt: "Premnagar TDF Wadi — photo 2" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-03.jpg", alt: "Premnagar TDF Wadi — photo 3" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-04.jpg", alt: "Premnagar TDF Wadi — photo 4" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-05.jpg", alt: "Premnagar TDF Wadi — photo 5" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-06.jpg", alt: "Premnagar TDF Wadi — photo 6" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-07.jpg", alt: "Premnagar TDF Wadi — photo 7" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-08.jpg", alt: "Premnagar TDF Wadi — photo 8" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-09.jpg", alt: "Premnagar TDF Wadi — photo 9" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-10.jpg", alt: "Premnagar TDF Wadi — photo 10" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-11.jpg", alt: "Premnagar TDF Wadi — photo 11" },
      { src: "/images/gallery/wadi-premnagar/wadi-premnagar-12.jpg", alt: "Premnagar TDF Wadi — photo 12" },
    ],
  },
  {
    id: "album-wadi-bagicha-manora",
    cat: "gallery",
    title: "Bagicha–Manora Wadi",
    d: "Fruit trees and intercrops on Wadi plots in Bagicha and Manora blocks.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-01.jpg",
    images: [
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-01.jpg", alt: "Bagicha–Manora Wadi — photo 1" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-02.jpg", alt: "Bagicha–Manora Wadi — photo 2" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-03.jpg", alt: "Bagicha–Manora Wadi — photo 3" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-04.jpg", alt: "Bagicha–Manora Wadi — photo 4" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-05.jpg", alt: "Bagicha–Manora Wadi — photo 5" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-06.jpg", alt: "Bagicha–Manora Wadi — photo 6" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-07.jpg", alt: "Bagicha–Manora Wadi — photo 7" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-08.jpg", alt: "Bagicha–Manora Wadi — photo 8" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-09.jpg", alt: "Bagicha–Manora Wadi — photo 9" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-10.jpg", alt: "Bagicha–Manora Wadi — photo 10" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-11.jpg", alt: "Bagicha–Manora Wadi — photo 11" },
      { src: "/images/gallery/wadi-bagicha-manora/wadi-bagicha-manora-12.jpg", alt: "Bagicha–Manora Wadi — photo 12" },
    ],
  },
  {
    id: "album-wadi-completed",
    cat: "gallery",
    title: "Completed TDF Wadi Projects",
    d: "Mature orchards and harvests from completed Wadi projects.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/wadi-completed/wadi-completed-01.jpg",
    images: [
      { src: "/images/gallery/wadi-completed/wadi-completed-01.jpg", alt: "Completed TDF Wadi Projects — photo 1" },
      { src: "/images/gallery/wadi-completed/wadi-completed-02.jpg", alt: "Completed TDF Wadi Projects — photo 2" },
      { src: "/images/gallery/wadi-completed/wadi-completed-03.jpg", alt: "Completed TDF Wadi Projects — photo 3" },
      { src: "/images/gallery/wadi-completed/wadi-completed-04.jpg", alt: "Completed TDF Wadi Projects — photo 4" },
      { src: "/images/gallery/wadi-completed/wadi-completed-05.jpg", alt: "Completed TDF Wadi Projects — photo 5" },
      { src: "/images/gallery/wadi-completed/wadi-completed-06.jpg", alt: "Completed TDF Wadi Projects — photo 6" },
      { src: "/images/gallery/wadi-completed/wadi-completed-07.jpg", alt: "Completed TDF Wadi Projects — photo 7" },
      { src: "/images/gallery/wadi-completed/wadi-completed-08.jpg", alt: "Completed TDF Wadi Projects — photo 8" },
      { src: "/images/gallery/wadi-completed/wadi-completed-09.jpg", alt: "Completed TDF Wadi Projects — photo 9" },
      { src: "/images/gallery/wadi-completed/wadi-completed-10.jpg", alt: "Completed TDF Wadi Projects — photo 10" },
      { src: "/images/gallery/wadi-completed/wadi-completed-11.jpg", alt: "Completed TDF Wadi Projects — photo 11" },
      { src: "/images/gallery/wadi-completed/wadi-completed-12.jpg", alt: "Completed TDF Wadi Projects — photo 12" },
    ],
  },
  {
    id: "album-watershed-maina-laranga",
    cat: "gallery",
    title: "Maina–Laranga Watershed",
    d: "Soil and water conservation work in the Maina–Laranga watershed, Bagicha block.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-01.jpg",
    images: [
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-01.jpg", alt: "Maina–Laranga Watershed — photo 1" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-02.jpg", alt: "Maina–Laranga Watershed — photo 2" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-03.jpg", alt: "Maina–Laranga Watershed — photo 3" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-04.jpg", alt: "Maina–Laranga Watershed — photo 4" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-05.jpg", alt: "Maina–Laranga Watershed — photo 5" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-06.jpg", alt: "Maina–Laranga Watershed — photo 6" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-07.jpg", alt: "Maina–Laranga Watershed — photo 7" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-08.jpg", alt: "Maina–Laranga Watershed — photo 8" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-09.jpg", alt: "Maina–Laranga Watershed — photo 9" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-10.jpg", alt: "Maina–Laranga Watershed — photo 10" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-11.jpg", alt: "Maina–Laranga Watershed — photo 11" },
      { src: "/images/gallery/watershed-maina-laranga/watershed-maina-laranga-12.jpg", alt: "Maina–Laranga Watershed — photo 12" },
    ],
  },
  {
    id: "album-watershed-devsara-jamhati",
    cat: "gallery",
    title: "Devsara–Jamhati Watershed",
    d: "Trenches, farm ponds, bunds and farming in the Devsara–Jamhati–Bada watershed.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-01.jpg",
    images: [
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-01.jpg", alt: "Devsara–Jamhati Watershed — photo 1" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-02.jpg", alt: "Devsara–Jamhati Watershed — photo 2" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-03.jpg", alt: "Devsara–Jamhati Watershed — photo 3" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-04.jpg", alt: "Devsara–Jamhati Watershed — photo 4" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-05.jpg", alt: "Devsara–Jamhati Watershed — photo 5" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-06.jpg", alt: "Devsara–Jamhati Watershed — photo 6" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-07.jpg", alt: "Devsara–Jamhati Watershed — photo 7" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-08.jpg", alt: "Devsara–Jamhati Watershed — photo 8" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-09.jpg", alt: "Devsara–Jamhati Watershed — photo 9" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-10.jpg", alt: "Devsara–Jamhati Watershed — photo 10" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-11.jpg", alt: "Devsara–Jamhati Watershed — photo 11" },
      { src: "/images/gallery/watershed-devsara-jamhati/watershed-devsara-jamhati-12.jpg", alt: "Devsara–Jamhati Watershed — photo 12" },
    ],
  },
  {
    id: "album-jiva",
    cat: "gallery",
    title: "NABARD JIVA Natural Farming",
    d: "Bio-input preparation, natural farming plots and farmer meetings under the JIVA project.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/jiva/jiva-01.jpg",
    images: [
      { src: "/images/gallery/jiva/jiva-01.jpg", alt: "NABARD JIVA Natural Farming — photo 1" },
      { src: "/images/gallery/jiva/jiva-02.jpg", alt: "NABARD JIVA Natural Farming — photo 2" },
      { src: "/images/gallery/jiva/jiva-03.jpg", alt: "NABARD JIVA Natural Farming — photo 3" },
      { src: "/images/gallery/jiva/jiva-04.jpg", alt: "NABARD JIVA Natural Farming — photo 4" },
      { src: "/images/gallery/jiva/jiva-05.jpg", alt: "NABARD JIVA Natural Farming — photo 5" },
      { src: "/images/gallery/jiva/jiva-06.jpg", alt: "NABARD JIVA Natural Farming — photo 6" },
      { src: "/images/gallery/jiva/jiva-07.jpg", alt: "NABARD JIVA Natural Farming — photo 7" },
      { src: "/images/gallery/jiva/jiva-08.jpg", alt: "NABARD JIVA Natural Farming — photo 8" },
      { src: "/images/gallery/jiva/jiva-09.jpg", alt: "NABARD JIVA Natural Farming — photo 9" },
      { src: "/images/gallery/jiva/jiva-10.jpg", alt: "NABARD JIVA Natural Farming — photo 10" },
      { src: "/images/gallery/jiva/jiva-11.jpg", alt: "NABARD JIVA Natural Farming — photo 11" },
      { src: "/images/gallery/jiva/jiva-12.jpg", alt: "NABARD JIVA Natural Farming — photo 12" },
    ],
  },
  {
    id: "album-beekeeping",
    cat: "gallery",
    title: "Beekeeping Programme",
    d: "Beekeeping training and support for 50 farmers in Manora block with the Forest Department and IIT Bombay.",
    type: "Photo album",
    meta: "5 photos",
    thumb: "/images/gallery/beekeeping/beekeeping-02.jpg",
    images: [
      { src: "/images/gallery/beekeeping/beekeeping-02.jpg", alt: "Beekeeping Programme — honeycomb inspection" },
      { src: "/images/gallery/beekeeping/beekeeping-03.jpg", alt: "Beekeeping Programme — farmer training in the field" },
      { src: "/images/gallery/beekeeping/beekeeping-04.jpg", alt: "Beekeeping Programme — beehive boxes in orchard" },
      { src: "/images/gallery/beekeeping/beekeeping-05.jpg", alt: "Beekeeping Programme — practical hive management demonstration" },
      { src: "/images/gallery/beekeeping/beekeeping-01.jpg", alt: "Beekeeping Programme — honey extraction equipment" },
    ],
  },
  {
    id: "album-kuposhan",
    cat: "gallery",
    title: "Kuposhan Se Bachaav",
    d: "Health camps and awareness sessions in 10 tribal villages of Manora block, with NABFOUNDATION support.",
    type: "Photo album",
    meta: "10 photos",
    thumb: "/images/gallery/kuposhan/kuposhan-01.jpg",
    images: [
      { src: "/images/gallery/kuposhan/kuposhan-01.jpg", alt: "Kuposhan Se Bachaav — photo 1" },
      { src: "/images/gallery/kuposhan/kuposhan-02.jpg", alt: "Kuposhan Se Bachaav — photo 2" },
      { src: "/images/gallery/kuposhan/kuposhan-03.jpg", alt: "Kuposhan Se Bachaav — photo 3" },
      { src: "/images/gallery/kuposhan/kuposhan-04.jpg", alt: "Kuposhan Se Bachaav — photo 4" },
      { src: "/images/gallery/kuposhan/kuposhan-05.jpg", alt: "Kuposhan Se Bachaav — photo 5" },
      { src: "/images/gallery/kuposhan/kuposhan-06.jpg", alt: "Kuposhan Se Bachaav — photo 6" },
      { src: "/images/gallery/kuposhan/kuposhan-07.jpg", alt: "Kuposhan Se Bachaav — photo 7" },
      { src: "/images/gallery/kuposhan/kuposhan-08.jpg", alt: "Kuposhan Se Bachaav — photo 8" },
      { src: "/images/gallery/kuposhan/kuposhan-09.jpg", alt: "Kuposhan Se Bachaav — photo 9" },
      { src: "/images/gallery/kuposhan/kuposhan-10.jpg", alt: "Kuposhan Se Bachaav — photo 10" },
    ],
  },
  {
    id: "album-fpo",
    cat: "gallery",
    title: "Farmer Producer Organisations",
    d: "Meetings and field activities of READS-promoted farmer producer organisations.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/fpo/fpo-01.jpg",
    images: [
      { src: "/images/gallery/fpo/fpo-01.jpg", alt: "Farmer Producer Organisations — photo 1" },
      { src: "/images/gallery/fpo/fpo-02.jpg", alt: "Farmer Producer Organisations — photo 2" },
      { src: "/images/gallery/fpo/fpo-03.jpg", alt: "Farmer Producer Organisations — photo 3" },
      { src: "/images/gallery/fpo/fpo-04.jpg", alt: "Farmer Producer Organisations — photo 4" },
      { src: "/images/gallery/fpo/fpo-05.jpg", alt: "Farmer Producer Organisations — photo 5" },
      { src: "/images/gallery/fpo/fpo-06.jpg", alt: "Farmer Producer Organisations — photo 6" },
      { src: "/images/gallery/fpo/fpo-07.jpg", alt: "Farmer Producer Organisations — photo 7" },
      { src: "/images/gallery/fpo/fpo-08.jpg", alt: "Farmer Producer Organisations — photo 8" },
      { src: "/images/gallery/fpo/fpo-09.jpg", alt: "Farmer Producer Organisations — photo 9" },
      { src: "/images/gallery/fpo/fpo-10.jpg", alt: "Farmer Producer Organisations — photo 10" },
      { src: "/images/gallery/fpo/fpo-11.jpg", alt: "Farmer Producer Organisations — photo 11" },
      { src: "/images/gallery/fpo/fpo-12.jpg", alt: "Farmer Producer Organisations — photo 12" },
    ],
  },
  {
    id: "album-rural-haat",
    cat: "gallery",
    title: "NABARD Rural Haats",
    d: "The Rural Haats at Madhidaand (Pratappur, Surajpur) and Bipatpur (Duldula, Jashpur).",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/rural-haat/rural-haat-08.jpg",
    images: [
      { src: "/images/gallery/rural-haat/rural-haat-08.jpg", alt: "NABARD Rural Haats — inauguration at Bipatpur" },
      { src: "/images/gallery/rural-haat/rural-haat-01.jpg", alt: "NABARD Rural Haats — photo 1" },
      { src: "/images/gallery/rural-haat/rural-haat-02.jpg", alt: "NABARD Rural Haats — photo 2" },
      { src: "/images/gallery/rural-haat/rural-haat-03.jpg", alt: "NABARD Rural Haats — photo 3" },
      { src: "/images/gallery/rural-haat/rural-haat-04.jpg", alt: "NABARD Rural Haats — photo 4" },
      { src: "/images/gallery/rural-haat/rural-haat-05.jpg", alt: "NABARD Rural Haats — photo 5" },
      { src: "/images/gallery/rural-haat/rural-haat-06.jpg", alt: "NABARD Rural Haats — photo 6" },
      { src: "/images/gallery/rural-haat/rural-haat-07.jpg", alt: "NABARD Rural Haats — photo 7" },
      { src: "/images/gallery/rural-haat/rural-haat-09.jpg", alt: "NABARD Rural Haats — photo 9" },
      { src: "/images/gallery/rural-haat/rural-haat-10.jpg", alt: "NABARD Rural Haats — photo 10" },
      { src: "/images/gallery/rural-haat/rural-haat-11.jpg", alt: "NABARD Rural Haats — photo 11" },
      { src: "/images/gallery/rural-haat/rural-haat-12.jpg", alt: "NABARD Rural Haats — photo 12" },
    ],
  },
  {
    id: "album-exhibitions",
    cat: "gallery",
    title: "Exhibitions & Melas",
    d: "Harit Kranti FPO stalls at the Grameen Bharat Mela in New Delhi, the Rajyotsav Mela in Raipur, the Kathal Mela and other exhibitions.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/exhibitions/exhibitions-01.jpg",
    images: [
      { src: "/images/gallery/exhibitions/exhibitions-01.jpg", alt: "Exhibitions & Melas — photo 1" },
      { src: "/images/gallery/exhibitions/exhibitions-02.jpg", alt: "Exhibitions & Melas — photo 2" },
      { src: "/images/gallery/exhibitions/exhibitions-03.jpg", alt: "Exhibitions & Melas — photo 3" },
      { src: "/images/gallery/exhibitions/exhibitions-04.jpg", alt: "Exhibitions & Melas — photo 4" },
      { src: "/images/gallery/exhibitions/exhibitions-05.jpg", alt: "Exhibitions & Melas — photo 5" },
      { src: "/images/gallery/exhibitions/exhibitions-06.jpg", alt: "Exhibitions & Melas — photo 6" },
      { src: "/images/gallery/exhibitions/exhibitions-07.jpg", alt: "Exhibitions & Melas — photo 7" },
      { src: "/images/gallery/exhibitions/exhibitions-08.jpg", alt: "Exhibitions & Melas — photo 8" },
      { src: "/images/gallery/exhibitions/exhibitions-09.jpg", alt: "Exhibitions & Melas — photo 9" },
      { src: "/images/gallery/exhibitions/exhibitions-10.jpg", alt: "Exhibitions & Melas — photo 10" },
      { src: "/images/gallery/exhibitions/exhibitions-11.jpg", alt: "Exhibitions & Melas — photo 11" },
      { src: "/images/gallery/exhibitions/exhibitions-12.jpg", alt: "Exhibitions & Melas — photo 12" },
    ],
  },
  {
    id: "album-training",
    cat: "gallery",
    title: "Training & Capacity Building",
    d: "Training sessions for self-help groups and farmers.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/training/training-01.jpg",
    images: [
      { src: "/images/gallery/training/training-01.jpg", alt: "Training & Capacity Building — photo 1" },
      { src: "/images/gallery/training/training-02.jpg", alt: "Training & Capacity Building — photo 2" },
      { src: "/images/gallery/training/training-03.jpg", alt: "Training & Capacity Building — photo 3" },
      { src: "/images/gallery/training/training-04.jpg", alt: "Training & Capacity Building — photo 4" },
      { src: "/images/gallery/training/training-05.jpg", alt: "Training & Capacity Building — photo 5" },
      { src: "/images/gallery/training/training-06.jpg", alt: "Training & Capacity Building — photo 6" },
      { src: "/images/gallery/training/training-07.jpg", alt: "Training & Capacity Building — photo 7" },
      { src: "/images/gallery/training/training-08.jpg", alt: "Training & Capacity Building — photo 8" },
      { src: "/images/gallery/training/training-09.jpg", alt: "Training & Capacity Building — photo 9" },
      { src: "/images/gallery/training/training-10.jpg", alt: "Training & Capacity Building — photo 10" },
      { src: "/images/gallery/training/training-11.jpg", alt: "Training & Capacity Building — photo 11" },
      { src: "/images/gallery/training/training-12.jpg", alt: "Training & Capacity Building — photo 12" },
    ],
  },
  {
    id: "album-exposure-visits",
    cat: "gallery",
    title: "Exposure Visits",
    d: "Farmers and FPO groups visiting READS' Wadi projects and Harit Kranti FPO.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/exposure-visits/exposure-visits-01.jpg",
    images: [
      { src: "/images/gallery/exposure-visits/exposure-visits-01.jpg", alt: "Exposure Visits — photo 1" },
      { src: "/images/gallery/exposure-visits/exposure-visits-02.jpg", alt: "Exposure Visits — photo 2" },
      { src: "/images/gallery/exposure-visits/exposure-visits-03.jpg", alt: "Exposure Visits — photo 3" },
      { src: "/images/gallery/exposure-visits/exposure-visits-04.jpg", alt: "Exposure Visits — photo 4" },
      { src: "/images/gallery/exposure-visits/exposure-visits-05.jpg", alt: "Exposure Visits — photo 5" },
      { src: "/images/gallery/exposure-visits/exposure-visits-06.jpg", alt: "Exposure Visits — photo 6" },
      { src: "/images/gallery/exposure-visits/exposure-visits-07.jpg", alt: "Exposure Visits — photo 7" },
      { src: "/images/gallery/exposure-visits/exposure-visits-08.jpg", alt: "Exposure Visits — photo 8" },
      { src: "/images/gallery/exposure-visits/exposure-visits-09.jpg", alt: "Exposure Visits — photo 9" },
      { src: "/images/gallery/exposure-visits/exposure-visits-10.jpg", alt: "Exposure Visits — photo 10" },
      { src: "/images/gallery/exposure-visits/exposure-visits-11.jpg", alt: "Exposure Visits — photo 11" },
      { src: "/images/gallery/exposure-visits/exposure-visits-12.jpg", alt: "Exposure Visits — photo 12" },
    ],
  },
  {
    id: "album-visits",
    cat: "gallery",
    title: "Official Visits",
    d: "Visits by officers from the Jila Panchayat, NABFOUNDATION, IGKV Raipur, KVK Jashpur and other institutions.",
    type: "Photo album",
    meta: "12 photos",
    thumb: "/images/gallery/visits/visits-01.jpg",
    images: [
      { src: "/images/gallery/visits/visits-01.jpg", alt: "Official Visits — photo 1" },
      { src: "/images/gallery/visits/visits-02.jpg", alt: "Official Visits — photo 2" },
      { src: "/images/gallery/visits/visits-03.jpg", alt: "Official Visits — photo 3" },
      { src: "/images/gallery/visits/visits-04.jpg", alt: "Official Visits — photo 4" },
      { src: "/images/gallery/visits/visits-05.jpg", alt: "Official Visits — photo 5" },
      { src: "/images/gallery/visits/visits-06.jpg", alt: "Official Visits — photo 6" },
      { src: "/images/gallery/visits/visits-07.jpg", alt: "Official Visits — photo 7" },
      { src: "/images/gallery/visits/visits-08.jpg", alt: "Official Visits — photo 8" },
      { src: "/images/gallery/visits/visits-09.jpg", alt: "Official Visits — photo 9" },
      { src: "/images/gallery/visits/visits-10.jpg", alt: "Official Visits — photo 10" },
      { src: "/images/gallery/visits/visits-11.jpg", alt: "Official Visits — photo 11" },
      { src: "/images/gallery/visits/visits-12.jpg", alt: "Official Visits — photo 12" },
    ],
  },
  {
    id: "album-giz",
    cat: "gallery",
    title: "GIZ Activities",
    d: "Meetings and field activities carried out with GIZ.",
    type: "Photo album",
    meta: "9 photos",
    thumb: "/images/gallery/giz/giz-01.jpg",
    images: [
      { src: "/images/gallery/giz/giz-01.jpg", alt: "GIZ Activities — photo 1" },
      { src: "/images/gallery/giz/giz-02.jpg", alt: "GIZ Activities — photo 2" },
      { src: "/images/gallery/giz/giz-03.jpg", alt: "GIZ Activities — photo 3" },
      { src: "/images/gallery/giz/giz-04.jpg", alt: "GIZ Activities — photo 4" },
      { src: "/images/gallery/giz/giz-05.jpg", alt: "GIZ Activities — photo 5" },
      { src: "/images/gallery/giz/giz-06.jpg", alt: "GIZ Activities — photo 6" },
      { src: "/images/gallery/giz/giz-07.jpg", alt: "GIZ Activities — photo 7" },
      { src: "/images/gallery/giz/giz-08.jpg", alt: "GIZ Activities — photo 8" },
      { src: "/images/gallery/giz/giz-09.jpg", alt: "GIZ Activities — photo 9" },
    ],
  },
  {
    id: "album-newspaper",
    cat: "gallery",
    title: "Newspaper Coverage",
    d: "Newspaper reports on READS' work.",
    type: "Photo album",
    meta: "9 photos",
    thumb: "/images/gallery/newspaper/newspaper-01.jpg",
    images: [
      { src: "/images/gallery/newspaper/newspaper-01.jpg", alt: "Newspaper Coverage — photo 1" },
      { src: "/images/gallery/newspaper/newspaper-02.jpg", alt: "Newspaper Coverage — photo 2" },
      { src: "/images/gallery/newspaper/newspaper-03.jpg", alt: "Newspaper Coverage — photo 3" },
      { src: "/images/gallery/newspaper/newspaper-04.jpg", alt: "Newspaper Coverage — photo 4" },
      { src: "/images/gallery/newspaper/newspaper-05.jpg", alt: "Newspaper Coverage — photo 5" },
      { src: "/images/gallery/newspaper/newspaper-06.jpg", alt: "Newspaper Coverage — photo 6" },
      { src: "/images/gallery/newspaper/newspaper-07.jpg", alt: "Newspaper Coverage — photo 7" },
      { src: "/images/gallery/newspaper/newspaper-08.jpg", alt: "Newspaper Coverage — photo 8" },
      { src: "/images/gallery/newspaper/newspaper-09.jpg", alt: "Newspaper Coverage — photo 9" },
    ],
  },
  {
    id: "album-awards-photos",
    cat: "gallery",
    title: "Awards",
    d: "Photographs from award ceremonies and certificates received by READS.",
    type: "Photo album",
    meta: "4 photos",
    thumb: "/images/gallery/awards-photos/awards-photos-01.jpg",
    images: [
      { src: "/images/gallery/awards-photos/awards-photos-01.jpg", alt: "Awards — photo 1" },
      { src: "/images/gallery/awards-photos/awards-photos-02.jpg", alt: "Awards — photo 2" },
      { src: "/images/gallery/awards-photos/awards-photos-03.jpg", alt: "Awards — photo 3" },
      { src: "/images/gallery/awards-photos/awards-photos-04.jpg", alt: "Awards — photo 4" },
    ],
  },
  ...(
    [
      ["photo-pears", "Pear Harvest", "/images/hero/hero-slide-1-pears.jpg", "A farmer gathering freshly harvested pears in an orchard"],
      ["photo-wadi", "Wadi Orchard Rows", "/images/hero/hero-slide-2-wadi.jpg", "Rows of young fruit trees in a Wadi orchard"],
      ["photo-family", "Farming Family", "/images/hero/hero-slide-3-family.jpg", "A farming couple holding a basket of fruit"],
      ["photo-harvest", "Carrying the Harvest", "/images/hero/hero-slide-4-harvest.jpg", "A woman carrying a crate of produce past rice fields"],
      ["photo-community", "Community Gathering", "/images/hero/hero-slide-5-community.jpg", "A large community gathering in an open field"],
      ["photo-orchard", "Farmer in the Field", "/images/farmers/women-farmer-orchard.jpg", "A farmer standing among climbing vegetable crops"],
      ["photo-award", "India Pride Awards 2025", "/images/awards/india-pride-2025-plaque.jpg", "Dainik Bhaskar India Pride Awards 2025 (Season 5) plaque, awarded to Rajesh Gupta, President, READS Jashpur"],
    ] as const
  ).map(([id, title, src, alt]) => ({
    id,
    cat: "photos" as const,
    title,
    d: alt + ".",
    type: "Photo",
    thumb: src,
    download: src,
    images: [{ src, alt }],
  })),
  ...(
    [
      ["xTOIZ5j0bhA", "NABARD Premnagar TDF Project with English Subtitle", "2024-07-30", 250, "The Premnagar Wadi (TDF) project film, with English subtitles."],
      ["PiKfDOo_sx0", "Fruits of Collectivisation", "2024-04-24", 327, "How the NABARD-supported Harit Kranti FPO in Jashpur began with the aggregation and marketing of Wadi produce.", "NABARD Online"],
      ["sB4e6zNYePI", "Premnagar wadi (TDF) Project", "2024-04-06", 250, "Film on the Premnagar Wadi project under NABARD's Tribal Development Fund."],
      ["gNiQn-fcc18", "Pratappur Wadi (TDF) Project", "2024-04-05", 213, "Film on the Pratappur Wadi project under NABARD's Tribal Development Fund."],
      ["cc_wbwhN9MM", "Devsara Jamhati Watershed project", "2023-08-06", 291, "NABARD Devsara Jamhati Watershed project, Block Shankargarh, District Balrampur (C.G.)."],
      ["7XN2-3MOvQY", "MAINA LARANGA WATERSHED PROJECT", "2023-08-06", 372, "NABARD Maina Laranga Watershed project, Block Bagicha, District Jashpur (C.G.)."],
      ["GjG3xawoRuQ", "NABARD STRAWBERRY PROJECT", "2023-08-06", 252, "NABARD FSPF Strawberry project, Block Bagicha, District Jashpur (C.G.)."],
      ["RJ4pkbu1WXk", "Nabard Wadi Development Programme Balrampur, Chhattisgrah", "2021-03-23", 620, "NABARD Wadi Development Programme in the Shankargarh and Rajpur blocks of Balrampur district (in Hindi)."],
      ["Zhcf_lAxhrQ", "FPO: Harit Kranti Aadiwasi Sahkari Samiti Maryadit Bagicha, Jashpur, Chhattisgarh", "2021-03-15", 538, "The Harit Kranti farmer producer organisation in Bagicha, registered in 2015 with the support of READS."],
    ] as [string, string, string, number, string, string?][]
  ).map(([youtubeId, title, date, secs, d, source]) => ({
    id: `video-${youtubeId}`,
    cat: "videos" as const,
    title,
    d,
    type: "Video",
    meta: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`,
    date,
    thumb: `/images/videos/${youtubeId}.jpg`,
    youtubeId,
    href: `https://www.youtube.com/watch?v=${youtubeId}`,
    source: source ?? "READS JASHPUR on YouTube",
  })),
  {
    id: "project-stats",
    cat: "stats",
    title: "Project Statistics & Reach Figures",
    d: "Organisation-wide reach figures and project-specific historical figures, each listed with its source.",
    type: "Data",
    meta: `${impactNotes.length} figures`,
  },
];

export const donateCauses = [
  { t: "Sustainable Agriculture", d: "Initiatives in sustainable agriculture and horticulture that respond to local priorities." },
  { t: "Water Security", d: "Community work on soil and water conservation." },
  { t: "Women's Livelihoods & Institutions", d: "Women's livelihoods, community institutions and rural well-being." },
];

export type DonatePurpose = {
  id: string;
  pillar: string;
  roman: string;
  value: string;
  label: string;
  desc: string;
  focus: string[];
};

export const donatePurposes: DonatePurpose[] = [
  {
    id: "pillar-1",
    pillar: "Pillar I",
    roman: "I",
    value: "Pillar I: Sustainable Agriculture & Horticulture",
    label: "Sustainable Agriculture & Horticulture",
    desc: "Supporting farmers with improved practices, crop diversification, WADI fruit orchards and natural farming.",
    focus: ["Agriculture", "Natural Farming", "Horticulture"],
  },
  {
    id: "pillar-2",
    pillar: "Pillar II",
    roman: "II",
    value: "Pillar II: Water, Soil & Climate Resilience",
    label: "Water, Soil & Climate Resilience",
    desc: "Promoting watershed development, soil conservation, water harvesting structures and climate-responsive practices.",
    focus: ["Water & Soil Conservation", "Climate Resilience"],
  },
  {
    id: "pillar-3",
    pillar: "Pillar III",
    roman: "III",
    value: "Pillar III: Community Well-being & Livelihoods",
    label: "Community Well-being & Livelihoods",
    desc: "Strengthening women's SHGs, livestock-based livelihoods, health & nutrition awareness and household resilience.",
    focus: ["Women Empowerment", "Livelihood & Livestock", "Health & Nutrition"],
  },
  {
    id: "pillar-4",
    pillar: "Pillar IV",
    roman: "IV",
    value: "Pillar IV: Markets, Institutions & Rural Development",
    label: "Markets, Institutions & Rural Development",
    desc: "Supporting Farmer Producer Organisations (FPOs), value addition, rural haats, market linkages and local institutions.",
    focus: ["FPO & Market Linkages", "Institution Building", "Rural Development"],
  },
];


// ---------------------------------------------------------------------------
// Landing-page copy for the restructured site (Nov 2026).
// Every figure, place and name below is taken from READS' own information
// already in this file — nothing here is new information.
// ---------------------------------------------------------------------------

/** Our Work landing page: the four pillars, each with its own focus areas. */
export const ourWorkPage = {
  eyebrow: "Our Work",
  titleLead: "Our",
  titleAccent: "Work.",
  intro:
    "Rural development challenges are interconnected. Farm productivity depends on healthy soils and reliable water; household resilience depends on diverse livelihoods; and local markets work better when farmers and community institutions have the skills and systems to participate. READS brings these elements together through four programme pillars and 11 focus areas.",
  indexTitle: "On this page",
  initiativesNote: "Six projects",
  reach: {
    eyebrow: "Reach & Outcomes",
    title: "Where the Work Happens. What Has Changed.",
  },
};

/** Our Members page: the working committee together on one page. */
export const membersPage = {
  eyebrow: "Our Members",
  titleLead: "Leadership Rooted in",
  titleAccent: "Community Development.",
  intro:
    "READS is guided by its governing body and management team. The organisation's leadership provides institutional direction, oversight and support for programmes implemented with rural communities.",
  groupsTitle: "By role",
  /** Shown under the heading until real member photographs are supplied. */
  photosNote: "Member photographs will be added to these cards as they are supplied.",
};

/** News & Events: the three dedicated sections reached from the landing page. */
type NewsSection = {
  label: string;
  to: string;
  key: "latest" | "events" | "stories";
  title: string;
  intro: string;
};

export const newsLatest: NewsSection = {
  label: "News & Events",
  key: "latest",
  to: "/news/news-and-events",
  title: "News & Events.",
  intro: "Visits, inaugurations, exhibitions, recognition and media coverage, with the date and place of each.",
};

export const newsEvents: NewsSection = {
  label: "Project & Activities",
  key: "events",
  to: "/news/project-and-activities",
  title: "Project & Activities.",
  intro: "Project reports with location, partner and period, and field activities such as health camps, exposure visits and trainings.",
};

export const newsStories: NewsSection = {
  label: "Stories of Change",
  key: "stories",
  to: "/news/stories",
  title: "Stories of Change.",
  intro: "Accounts from the farming families, collectives and villages READS works alongside.",
};

/** The three dedicated News & Events sections, in navigation order. */
export const newsSections: NewsSection[] = [newsLatest, newsEvents, newsStories];

/** Key Initiatives landing: what the initiatives set out to do, where, and what changed. */
export const keyInitiativesSections = {
  objectives: {
    title: "Featured Projects.",
    intro: "What each type of project sets out to do.",
    items: strategicInitiatives,
  },
  communities: {
    title: "Communities & Locations.",
    intro: "The villages, blocks and districts the initiatives reach.",
    places: [
      { t: "3 districts", d: "Jashpur, Balrampur and Surajpur in Northern Chhattisgarh." },
      { t: "13 blocks", d: "Project work spread across thirteen blocks of the three districts." },
      { t: "505 villages", d: "Villages where READS works alongside farming and tribal communities." },
      { t: "1,000+ Self-Help Groups", d: "As instructed by READS for the updated website." },
    ],
  },
  outcomes: {
    title: "Project Figures.",
    intro: "Project-specific figures, each with its project and period.",
    items: [
      { t: "2,000+ farmers", d: "Trained through the Chhattisgarh State Government's CSSDA." },
      { t: "155 women, 14 SHGs", d: "Trained in scented rice processing under NABARD's LEDP, Bagicha block (completed March 2018)." },
      { t: "50 beekeepers", d: "Across nine villages of Manora block; 100 honeybee colonies distributed in September 2023." },
      { t: "640 family baselines", d: "Across 10 villages under Kuposhan Se Bachav, with 300 selected beneficiaries." },
    ],
  },
};

/** No vacancy is open until READS approves one; add approved roles here. */
export const careerOpeningsAreSample = false;

export const careerOpenings: { t: string; type: string; place: string; length: string; about: string; looking: string[] }[] = [];

export const careerPage = {
  eyebrow: "Careers at READS",
  titleLead: "Work With Communities.",
  titleAccent: "Help Build Sustainable Change.",
  intro:
    "READS welcomes committed professionals and field practitioners who are interested in rural development, sustainable agriculture, community institutions and inclusive livelihoods. Vacancies are announced when approved positions become available.",
  howToApply: {
    title: "How to Apply",
    steps: [
      "Send your résumé and a short note on your field experience to the recruitment email below.",
      "Put the post name in the subject line so your application reaches the right team.",
      "For questions about a post, call the READS office during office hours.",
    ],
    note: "Applications are reviewed as they arrive, and shortlisted candidates are contacted by phone or email.",
  },
  recruitment: {
    title: "Recruitment Contact",
    intro: "For anything relating to a post at READS, write to the office.",
  },
};

/** Contact Us page: typography-led introduction and the enquiry routes. */
export const contactPage = {
  eyebrow: "Contact Us",
  titleLead: "Connect With",
  titleAccent: "READS.",
  intro:
    "For programme information, partnership enquiries, media requests or general questions, please contact the READS office.",
  enquiries: [
    { t: "General enquiries", d: "Questions about READS, our work and how to get involved.", href: "mailto:readsjsp01@gmail.com", label: "readsjsp01@gmail.com" },
    { t: "Partnerships & CSR", d: "Programme funding, technical collaboration and institutional convergence.", to: "/about", label: "About our partners" },
    { t: "Careers", d: "Openings, applications and recruitment questions.", to: "/career", label: "Career page" },
    { t: "Support READS", d: "Contribute to community-led rural development.", to: "/donate", label: "Support Us" },
  ],
};

/**
 * Hover menus under the main bar. The bar itself stays the six `nav` items; every
 * page below an item is listed here so visitors can reach it straight from the bar.
 * `links` renders a single-column menu; `columns` (Our Work, Resources) is the same plain list
 * of group names, and hovering one opens its pages in a pop-up beside it.
 * Resources links open the library on the Resources page with that group or tag already chosen.
 */
export type NavMenuLink = { label: string; to: string; hash?: string; search?: { type: ResourceFilter } };
/** `overview` labels a closing link to the column's own page or section, shown under its pages. */
export type NavMenuColumn = NavMenuLink & { overview?: string; items?: NavMenuLink[]; num?: number };
export type NavMenu = { links?: NavMenuLink[]; columns?: NavMenuColumn[] };

export const navMenus: Record<string, NavMenu> = {
  "/about": {
    links: [
      { label: "Who We Are", to: "/about", hash: "who-we-are" },
      { label: "Our Members", to: "/members" },
      { label: "Vision & Mission", to: "/about", hash: "vision-mission" },
      { label: "Selected Milestones", to: "/about", hash: "milestones" },
      { label: "Our Partners", to: "/partners" },
    ],
  },
  "/our-work": {
    columns: [
      ...pillars.map((p, i) => ({
        num: i + 1,
        label: p.t,
        to: "/our-work",
        hash: p.slug,
        items: focusAreas
          .filter((f) => f.pillar === i + 1)
          .map((f) => ({ label: f.t, to: focusAreaPaths[f.slug as keyof typeof focusAreaPaths] as string })),
      })),
    ],
  },
  "/resources": {
    columns: resourceGroups.map((g) => ({
      // The group name itself opens the whole group; no extra "All ..." line in the menu.
      label: g.t,
      to: "/resources",
      hash: "explore",
      search: { type: g.key },
      items: g.subs.map((k) => ({
        label: resourceCategories.find((c) => c.key === k)!.t,
        to: "/resources",
        hash: "explore",
        search: { type: k },
      })),
    })),
    links: [{ label: "Awards & Achievements", to: "/awards" }],
  },
  "/news": {
    links: newsSections.map((s) => ({ label: s.label, to: s.to })),
  },
  "/contact": {
    links: [
      { label: "Get in Touch", to: "/contact" },
      { label: "Careers", to: "/career" },
    ],
  },
};

