import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://national-engg-works.onrender.com/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fast in-memory cache and in-flight request deduplication for instant product loading
const responseCache = new Map();
const inFlightRequests = new Map();

const originalGet = api.get.bind(api);

api.get = (url, config = {}) => {
  if (config.noCache) {
    return originalGet(url, config);
  }

  // Cache catalog and product endpoints for ultra-fast response
  if (
    url === "/machinery" ||
    url === "/categories" ||
    url === "/products" ||
    url.startsWith("/machinery/") ||
    url.startsWith("/categories/")
  ) {
    const cacheKey = `${url}_${JSON.stringify(config.params || {})}`;

    if (responseCache.has(cacheKey)) {
      const entry = responseCache.get(cacheKey);
      if (Date.now() - entry.timestamp < 60000) {
        return Promise.resolve(entry.data);
      }
    }

    if (inFlightRequests.has(cacheKey)) {
      return inFlightRequests.get(cacheKey);
    }

    const reqPromise = originalGet(url, config)
      .then((res) => {
        responseCache.set(cacheKey, { data: res, timestamp: Date.now() });
        inFlightRequests.delete(cacheKey);
        return res;
      })
      .catch((err) => {
        inFlightRequests.delete(cacheKey);
        throw err;
      });

    inFlightRequests.set(cacheKey, reqPromise);
    return reqPromise;
  }

  return originalGet(url, config);
};

export const FALLBACK_CATEGORIES = [
  {
    _id: "cat-1",
    categoryName: "Sheetfed Offset Printing Machines",
    slug: "mixing-machines",
    type: "both",
    description:
      "Precision-engineered sheetfed offset printing machines designed for reliable commercial and industrial printing.",
    image: "/images/cat-sm250s.png",
    icon: "Cog",
    status: "Active",
  },
  {
    _id: "cat-2",
    categoryName: "Printing Press Machinery",
    slug: "dough-processing",
    type: "both",
    description:
      "Dependable printing press machinery built for consistent impression quality and smooth sheet handling.",
    image: "/images/cat-ds650.png",
    icon: "Layers",
    status: "Active",
  },
  {
    _id: "cat-3",
    categoryName: "Sheet Handling & Finishing",
    slug: "slicing-systems",
    type: "both",
    description:
      "Precision sheet feeding, alignment, and finishing equipment supporting efficient pressroom operations.",
    image: "/images/cat-bs450.png",
    icon: "Scissors",
    status: "Active",
  },
  {
    _id: "cat-4",
    categoryName: "Printing Machine Components",
    slug: "baking-support",
    type: "both",
    description:
      "Durable rollers, cylinders, gears, and precision-machined spare parts for printing press machinery.",
    image: "/images/cat-pf24.png",
    icon: "Thermometer",
    status: "Active",
  },
  {
    _id: "cat-5",
    categoryName: "Customized Machinery Solutions",
    slug: "flour-material-prep",
    type: "both",
    description:
      "Tailored industrial printing machinery configurations engineered to match specific production requirements.",
    image: "/images/cat-fs500.png",
    icon: "Filter",
    status: "Active",
  },
];

export const FALLBACK_MACHINERY = [
  {
    _id: "AB-SM250S",
    modelCode: "AB-SM250S",
    homeCode: "AB-SM250S",
    machineryName: "Sheetfed Offset Printing Machine",
    homeTitle: "Sheetfed Offset Printing Machine",
    detailTitle: "Sheetfed Offset Printing Machine",
    matrixTitle: "AB-SM250S Sheetfed Offset Printing Machine",
    badge: "FLAGSHIP",
    homeBadgeRight: "OFFSET PRESS",
    matrixBadgeMid: "SHEETFED OFFSET",
    matrixBadgeRight: "INDUSTRIAL GRADE",
    imageSpecOverlay: "Sheetfed Offset Series",
    description:
      "Designed for professional printing operations, our sheetfed offset printing machinery focuses on precision, efficient sheet handling, and dependable production performance.",
    homeDescription:
      "Precision-engineered sheetfed offset printing machine built for reliable commercial and industrial printing performance.",
    detailSubtitle:
      "Designed for professional printing operations, our sheetfed offset printing machinery focuses on precision, efficient sheet handling, and dependable production performance.",
    category: "Mixing Machines",
    categoryLabel: "SHEETFED OFFSET PRINTING",
    homeCategoryLabel: "SHEETFED OFFSET PRINTING",
    matrixCategory: "Sheetfed Offset Printing Machines",
    images: [
      "/images/detail-main.png",
      "/images/detail-thumb-1.png",
      "/images/detail-thumb-2.png",
      "/images/detail-thumb-3.png",
      "/images/detail-thumb-4.png",
    ],
    homeImage: "/images/home-mach-1.png",
    catalogImage: "/images/cat-sm250s.png",
    matrixImage: "/images/find-mach-1.png",
    detailMainImage: "/images/detail-main.png",
    capacityRating: "High-Volume Industrial",
    sanitaryAlloy: "Heavy-Duty Cast Iron Frame",
    driveTransmission: "Variable Frequency Drive (VFD)",
    hydrationProfile: "Commercial Printing",
    throughputTier: "Industrial Printing Plant",
    automationTier: "Sheetfed Offset Press",
    featuredOnHome: true,
    featuredOnMatrix: true,
    homeOrder: 1,
    catalogOrder: 1,
    matrixOrder: 1,
    keySpecsGrid: [
      { label: "MACHINE TYPE", value: "Offset", unit: "Sheetfed", sub: "Industrial printing press" },
      { label: "CONSTRUCTION", value: "Heavy", unit: "Duty", sub: "Rigid structural frame" },
      { label: "SHEET HANDLING", value: "Aligned", unit: "Feed", sub: "Precision registration" },
      { label: "MANUFACTURER", value: "NEW", unit: "OEM", sub: "National Engineering Works" },
    ],
    featurePills: [
      "SHEETFED OFFSET PRINTING",
      "PRECISION REGISTRATION",
      "RIGID INDUSTRIAL FRAME",
      "EFFICIENT SHEET HANDLING",
    ],
    matrixBullets: [
      "Precision-engineered for efficient sheet handling",
      "Rigid industrial-grade structural construction",
    ],
    specifications: [
      { parameter: "Model Number", value: "AB-SM250S", notes: "National Engineering Works" },
      { parameter: "Machine Classification", value: "Sheetfed Offset Printing Machine", notes: "Commercial & industrial printing" },
      { parameter: "Technical Specifications", value: "Available on Enquiry", notes: "Contact our engineering desk" },
    ],
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-SM130",
    modelCode: "AB-SM130",
    homeCode: "AB-SM130",
    machineryName: "Commercial Sheetfed Offset Press",
    homeTitle: "Commercial Sheetfed Offset Press",
    detailTitle: "Commercial Sheetfed Offset Press",
    matrixTitle: "AB-SM130 Commercial Sheetfed Offset Press",
    badge: "",
    homeBadgeRight: "COMMERCIAL",
    matrixBadgeMid: "OFFSET PRESS",
    matrixBadgeRight: "COMMERCIAL SERIES",
    imageSpecOverlay: "Commercial Offset Press",
    description:
      "Reliable commercial sheetfed offset printing press built for consistent print quality, smooth sheet feeding, and everyday pressroom productivity.",
    homeDescription:
      "Standard commercial offset printing press engineered for precision registration and dependable daily print runs.",
    detailSubtitle:
      "Designed for commercial printing businesses seeking reliable sheetfed offset performance and operator-friendly operation.",
    category: "Mixing Machines",
    categoryLabel: "SHEETFED OFFSET PRINTING",
    homeCategoryLabel: "SHEETFED OFFSET PRINTING",
    matrixCategory: "Sheetfed Offset Printing Machines",
    images: ["/images/cat-sm130.png"],
    homeImage: "/images/home-mach-2.png",
    catalogImage: "/images/cat-sm130.png",
    matrixImage: "/images/find-mach-2.png",
    detailMainImage: "/images/cat-sm130.png",
    capacityRating: "Medium Commercial Print",
    sanitaryAlloy: "Heavy-Duty Cast Iron Frame",
    driveTransmission: "Precision Gear Transmission",
    hydrationProfile: "Commercial Printing",
    throughputTier: "Medium Commercial Press",
    automationTier: "Sheetfed Offset Press",
    featuredOnHome: true,
    featuredOnMatrix: true,
    homeOrder: 2,
    catalogOrder: 2,
    matrixOrder: 2,
    matrixBullets: [
      "Consistent print quality and accurate sheet registration",
      "Operator-friendly pressroom controls and maintenance access",
    ],
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-PM80",
    modelCode: "AB-PM80",
    homeCode: "AB-PM80",
    machineryName: "Printing Press Machinery",
    homeTitle: "Printing Press Machinery",
    detailTitle: "Printing Press Machinery",
    matrixTitle: "AB-PM80 Printing Press Machinery",
    badge: "",
    homeBadgeRight: "PRESS UNIT",
    matrixBadgeMid: "PRESS MACHINERY",
    matrixBadgeRight: "HEAVY DUTY",
    imageSpecOverlay: "Industrial Press Unit",
    description:
      "Heavy-duty printing press machinery engineered with precision gear transmission and durable construction for modern printing operations.",
    homeDescription:
      "Dependable industrial printing press unit built for consistent impression quality and long-term pressroom service.",
    detailSubtitle:
      "Precision-engineered printing press machinery focused on mechanical stability, consistent output, and dependable production.",
    category: "Mixing Machines",
    categoryLabel: "PRINTING PRESS MACHINERY",
    homeCategoryLabel: "PRINTING PRESS MACHINERY",
    matrixCategory: "Printing Press Machinery",
    images: ["/images/cat-pm80.png"],
    homeImage: "/images/home-mach-3.png",
    catalogImage: "/images/cat-pm80.png",
    matrixImage: "/images/find-mach-4.png",
    detailMainImage: "/images/cat-pm80.png",
    capacityRating: "Medium Commercial Print",
    sanitaryAlloy: "Precision Machined Steel",
    driveTransmission: "Precision Gear Transmission",
    hydrationProfile: "Books & Publications",
    throughputTier: "Medium Commercial Press",
    automationTier: "Printing Press Machinery",
    featuredOnHome: true,
    featuredOnMatrix: true,
    homeOrder: 3,
    catalogOrder: 3,
    matrixOrder: 4,
    matrixBullets: [
      "Enclosed industrial control panel for safe operation",
      "Balanced rotating assemblies for steady print runs",
    ],
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-KM100",
    modelCode: "AB-KM100",
    homeCode: "AB-KM100",
    machineryName: "Heavy-Duty Industrial Press System",
    homeTitle: "Heavy-Duty Industrial Press System",
    detailTitle: "Heavy-Duty Industrial Press System",
    matrixTitle: "AB-KM100 Heavy-Duty Industrial Press System",
    badge: "INDUSTRIAL",
    homeBadgeRight: "HEAVY DUTY",
    matrixBadgeMid: "HEAVY DUTY",
    matrixBadgeRight: "INDUSTRIAL PRESS",
    imageSpecOverlay: "Reinforced Press Series",
    description:
      "Built for demanding commercial and packaging printing operations requiring reinforced structural framing and stable impression pressure.",
    homeDescription:
      "Reinforced industrial printing press system designed for reliable long-run production and paperboard printing.",
    category: "Mixing Machines",
    categoryLabel: "PRINTING PRESS MACHINERY",
    homeCategoryLabel: "PRINTING PRESS MACHINERY",
    matrixCategory: "Printing Press Machinery",
    images: ["/images/cat-km100.png"],
    homeImage: "/images/home-mach-4.png",
    catalogImage: "/images/cat-km100.png",
    matrixImage: "/images/cat-km100.png",
    detailMainImage: "/images/cat-km100.png",
    capacityRating: "High-Volume Industrial",
    sanitaryAlloy: "Heavy-Duty Cast Iron Frame",
    driveTransmission: "Industrial Motor Drive",
    featuredOnHome: true,
    featuredOnMatrix: false,
    homeOrder: 4,
    catalogOrder: 4,
    matrixOrder: 7,
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-DS650",
    modelCode: "AB-DS650",
    homeCode: "AB-DS650",
    machineryName: "Precision Sheet Handling Unit",
    homeTitle: "Precision Sheet Handling Unit",
    detailTitle: "Precision Sheet Handling Unit",
    matrixTitle: "AB-DS650 Precision Sheet Handling Unit",
    badge: "FAST-SHIP",
    homeBadgeRight: "SHEET HANDLING",
    matrixBadgeMid: "SHEET HANDLING",
    matrixBadgeRight: "HIGH PRECISION",
    imageSpecOverlay: "Aligned Sheet Handling",
    description:
      "Precision sheet feeding and transfer system engineered for smooth alignment, steady movement, and reliable pressroom workflow.",
    homeDescription:
      "Accurate sheet handling equipment designed to support smooth feeding and consistent registration across print jobs.",
    category: "Dough Processing",
    categoryLabel: "SHEET HANDLING",
    homeCategoryLabel: "SHEET HANDLING",
    matrixCategory: "Sheet Handling Systems",
    images: ["/images/cat-ds650.png"],
    homeImage: "/images/home-mach-5.png",
    catalogImage: "/images/cat-ds650.png",
    matrixImage: "/images/find-mach-3.png",
    detailMainImage: "/images/cat-ds650.png",
    capacityRating: "Medium Commercial Print",
    sanitaryAlloy: "Precision Machined Steel",
    driveTransmission: "Variable Frequency Drive (VFD)",
    hydrationProfile: "Packaging & Cartons",
    throughputTier: "Medium Commercial Press",
    automationTier: "Printing Press Machinery",
    featuredOnHome: true,
    featuredOnMatrix: true,
    homeOrder: 5,
    catalogOrder: 5,
    matrixOrder: 3,
    matrixBullets: [
      "Smooth sheet transfer and reliable feeder alignment",
      "Simple access for routine pressroom maintenance",
    ],
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-BS450",
    modelCode: "AB-BS450",
    homeCode: "AB-BS450",
    machineryName: "Printing Press Finishing Unit",
    homeTitle: "Printing Press Finishing Unit",
    detailTitle: "Printing Press Finishing Unit",
    matrixTitle: "AB-BS450 Printing Press Finishing Unit",
    badge: "",
    homeBadgeRight: "FINISHING",
    imageSpecOverlay: "Press Finishing System",
    description:
      "Dependable finishing equipment engineered for clean, accurate processing and smooth post-press production handling.",
    homeDescription:
      "Precision-built finishing unit supporting efficient and organized post-press handling in printing facilities.",
    category: "Slicing Systems",
    categoryLabel: "SHEET HANDLING & FINISHING",
    homeCategoryLabel: "SHEET HANDLING & FINISHING",
    matrixCategory: "Sheet Handling Systems",
    images: ["/images/cat-bs450.png"],
    homeImage: "/images/home-mach-6.png",
    catalogImage: "/images/cat-bs450.png",
    matrixImage: "/images/cat-bs450.png",
    detailMainImage: "/images/cat-bs450.png",
    capacityRating: "High-Volume Industrial",
    sanitaryAlloy: "Precision Machined Steel",
    driveTransmission: "Variable Frequency Drive (VFD)",
    featuredOnHome: true,
    featuredOnMatrix: false,
    homeOrder: 6,
    catalogOrder: 6,
    matrixOrder: 8,
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-TS300",
    modelCode: "AB-TS300",
    homeCode: "AB-TS300",
    machineryName: "Sheet Delivery & Transfer System",
    homeTitle: "Sheet Delivery & Transfer System",
    detailTitle: "Sheet Delivery & Transfer System",
    matrixTitle: "AB-TS300 Sheet Delivery & Transfer System",
    badge: "",
    matrixBadgeMid: "SHEET DELIVERY",
    matrixBadgeRight: "IN-LINE READY",
    imageSpecOverlay: "Sheet Delivery System",
    description:
      "Engineered for steady, organized sheet delivery and smooth handling across commercial and industrial printing runs.",
    category: "Slicing Systems",
    categoryLabel: "SHEET HANDLING & FINISHING",
    homeCategoryLabel: "SHEET HANDLING & FINISHING",
    matrixCategory: "Sheet Handling Systems",
    images: ["/images/cat-ts300.png"],
    homeImage: "/images/cat-ts300.png",
    catalogImage: "/images/cat-ts300.png",
    matrixImage: "/images/find-mach-5.png",
    detailMainImage: "/images/cat-ts300.png",
    capacityRating: "High-Volume Industrial",
    sanitaryAlloy: "Precision Machined Steel",
    driveTransmission: "Variable Frequency Drive (VFD)",
    featuredOnHome: false,
    featuredOnMatrix: true,
    homeOrder: 7,
    catalogOrder: 7,
    matrixOrder: 5,
    matrixBullets: [
      "Organized stack delivery for printed sheets",
      "Reliable construction for steady daily operation",
    ],
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-PF24",
    modelCode: "AB-PF24",
    homeCode: "AB-PF24",
    machineryName: "Printing Machine Components",
    homeTitle: "Printing Machine Components",
    detailTitle: "Printing Machine Components",
    matrixTitle: "AB-PF24 Printing Machine Components",
    badge: "",
    matrixBadgeMid: "OEM COMPONENTS",
    matrixBadgeRight: "PRECISION PARTS",
    imageSpecOverlay: "Precision Press Parts",
    description:
      "Precision-machined rollers, cylinders, gears, and essential printing machine components inspected for durability and accurate fitment.",
    category: "Baking Support",
    categoryLabel: "PRINTING MACHINE COMPONENTS",
    homeCategoryLabel: "PRINTING MACHINE COMPONENTS",
    matrixCategory: "Printing Machine Components",
    images: ["/images/cat-pf24.png"],
    homeImage: "/images/cat-pf24.png",
    catalogImage: "/images/cat-pf24.png",
    matrixImage: "/images/find-mach-6.png",
    detailMainImage: "/images/cat-pf24.png",
    capacityRating: "Custom Production Setup",
    sanitaryAlloy: "Hardened Alloy Cylinders",
    driveTransmission: "Precision Gear Transmission",
    featuredOnHome: false,
    featuredOnMatrix: true,
    homeOrder: 8,
    catalogOrder: 8,
    matrixOrder: 6,
    matrixBullets: [
      "Quality-checked rollers, cylinders, and mechanical assemblies",
      "Engineered for dependable fitment and long service life",
    ],
    stockStatus: "In Stock",
    status: "Active",
  },
  {
    _id: "AB-FS500",
    modelCode: "AB-FS500",
    homeCode: "AB-FS500",
    machineryName: "Customized Machinery Solutions",
    homeTitle: "Customized Machinery Solutions",
    detailTitle: "Customized Machinery Solutions",
    matrixTitle: "AB-FS500 Customized Machinery Solutions",
    badge: "",
    imageSpecOverlay: "Custom Engineering",
    description:
      "Tailored industrial printing machinery solutions engineered in consultation with our team to match your specific production needs.",
    category: "Flour & Material Prep",
    categoryLabel: "CUSTOMIZED SOLUTIONS",
    homeCategoryLabel: "CUSTOMIZED SOLUTIONS",
    matrixCategory: "Customized Machinery Solutions",
    images: ["/images/cat-fs500.png"],
    homeImage: "/images/cat-fs500.png",
    catalogImage: "/images/cat-fs500.png",
    matrixImage: "/images/cat-fs500.png",
    detailMainImage: "/images/cat-fs500.png",
    capacityRating: "Custom Production Setup",
    sanitaryAlloy: "Precision Machined Steel",
    driveTransmission: "Industrial Motor Drive",
    featuredOnHome: false,
    featuredOnMatrix: false,
    homeOrder: 9,
    catalogOrder: 9,
    matrixOrder: 9,
    stockStatus: "In Stock",
    status: "Active",
  },
];

export default api;
