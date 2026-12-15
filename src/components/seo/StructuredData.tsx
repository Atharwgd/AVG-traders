/**
 * JSON-LD structured data for AVG Traders.
 *
 * Everything asserted here is a fact already published elsewhere on the site —
 * registration numbers come from /certificates, product specs from the Products
 * section. Nothing is invented: no street address, no founding date, no review
 * or rating data, since inventing any of those is both dishonest and, in the
 * case of reviews, against Google's structured-data policy.
 *
 * Rendered as a server component, so the <script> lands in the static HTML and
 * is visible to crawlers and agents without running any JavaScript.
 */

const BASE = "https://avgtraders.com";
const ORG_ID = `${BASE}/#organization`;
const SITE_ID = `${BASE}/#website`;

const products = [
  {
    name: "Red Onion",
    description:
      "Nashik red onion for export: deep red/purple skin, pungent flavour, dependable shelf life. Grades 35-45mm, 45-55mm and 55mm+. Available year-round.",
    image: `${BASE}/red-onion.webp`,
    category: "Fresh Onion",
  },
  {
    name: "Pink Onion",
    description:
      "Rose-skinned Indian onion with a mild to medium flavour, graded 40-50mm and 50-60mm. Suited to fresh consumption, salads and retail.",
    image: `${BASE}/pink-onion.webp`,
    category: "Fresh Onion",
  },
  {
    name: "White Onion",
    description:
      "Crisp, mild white onion graded 40-50mm and 50-60mm, used fresh and as the base for dehydrated onion products.",
    image: `${BASE}/white-onion.webp`,
    category: "Fresh Onion",
  },
  {
    name: "Fresh Ginger",
    description:
      "Aromatic Indian ginger with sharp pungency and high fibre, 50g+ rhizomes. Available year-round for fresh consumption and food processing.",
    image: `${BASE}/ginger.webp`,
    category: "Fresh Ginger",
  },
  {
    name: "Dehydrated Onion Flakes",
    description:
      "Dried onion in kibbled, chopped and minced cuts, white and red/pink, moisture below 5%. For seasoning blends, ready meals, snacks and HoReCa. Bulk and retail packs.",
    image: `${BASE}/dehydrated-onion-flakes.webp`,
    category: "Dehydrated Onion",
  },
  {
    name: "Dehydrated Onion Powder",
    description:
      "Food-grade onion powder and granules with consistent colour and flavour, moisture below 5%. For spice blends, soups, sauces and snack coatings.",
    image: `${BASE}/dehydrated-onion-powder.webp`,
    category: "Dehydrated Onion",
  },
  {
    name: "Fried Onion (Birista)",
    description:
      "Crispy golden-fried onion slices, 15-20% oil, moisture below 5%. A biryani, ready-meal and HoReCa staple in export-grade bulk packs.",
    image: `${BASE}/fried-onion.webp`,
    category: "Fried Onion",
  },
];

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "AVG Traders",
  legalName: "Atul Vilas Gade",
  url: `${BASE}/`,
  logo: {
    "@type": "ImageObject",
    url: `${BASE}/logo-header-light.svg`,
    caption: "AVG Traders",
  },
  image: `${BASE}/og-image-1200x630-light.png`,
  description:
    "AVG Traders is a trading and export house in the Nashik onion belt, Maharashtra, India. We supply fresh red, pink and white onions, fresh ginger, and dehydrated onion flakes, powder and fried onion (birista) to buyers worldwide.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nashik",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  telephone: "+91-70588-75028",
  email: "business@avgtraders.com",
  sameAs: [
    "https://www.linkedin.com/company/avg-traders/",
    "https://www.instagram.com/gade.atul/",
  ],
  // Public registration numbers, each verifiable on the issuing authority's
  // own portal. Listed on /certificates with links to those portals.
  identifier: [
    { "@type": "PropertyValue", name: "GSTIN", value: "27AKRPG7273L2ZE" },
    { "@type": "PropertyValue", name: "Import Export Code (IEC)", value: "3108000438" },
    { "@type": "PropertyValue", name: "APEDA RCMC", value: "184816" },
    { "@type": "PropertyValue", name: "Udyam Registration", value: "UDYAM-MH-23-0121517" },
  ],
  areaServed: "Worldwide",
  knowsAbout: [
    "Onion export",
    "Fresh onion sourcing and grading",
    "Dehydrated onion processing",
    "Ginger export",
    "Agricultural commodity export from India",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+91-70588-75028",
    email: "business@avgtraders.com",
    areaServed: "Worldwide",
    availableLanguage: ["English", "Hindi", "Marathi"],
  },
};

const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${BASE}/`,
  name: "AVG Traders",
  description:
    "Onion and ginger exporters from Nashik, India — fresh and dehydrated.",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
};

type PageKey = "home" | "certificates" | "privacy";

const pages: Record<
  PageKey,
  { path: string; type: string; name: string; description: string }
> = {
  home: {
    path: "/",
    type: "WebPage",
    name: "AVG Traders — Onion & Ginger Exporters from Nashik, India",
    description:
      "Fresh red, pink and white onions, fresh ginger, and dehydrated onion flakes, powder and fried onion (birista), exported from Nashik to buyers worldwide.",
  },
  certificates: {
    path: "/certificates/",
    type: "WebPage",
    name: "Verify Our Registrations — APEDA, IEC, GST & FSSAI",
    description:
      "AVG Traders' export registrations with links to the issuing authorities' own verification portals.",
  },
  privacy: {
    path: "/privacy/",
    type: "WebPage",
    name: "Privacy Policy",
    description:
      "How AVG Traders handles the information you send through this website.",
  },
};

function buildGraph(page: PageKey) {
  const p = pages[page];
  const url = `${BASE}${p.path}`;

  const webPage: Record<string, unknown> = {
    "@type": p.type,
    "@id": `${url}#webpage`,
    url,
    name: p.name,
    description: p.description,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };

  const graph: Record<string, unknown>[] = [organization, website, webPage];

  if (page === "home") {
    graph.push({
      "@type": "ItemList",
      "@id": `${BASE}/#products`,
      name: "Products exported by AVG Traders",
      numberOfItems: products.length,
      itemListElement: products.map((product, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: product.image,
          category: product.category,
          brand: { "@id": ORG_ID },
          countryOfOrigin: { "@type": "Country", name: "India" },
        },
      })),
    });
  } else {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: p.name, item: url },
      ],
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export default function StructuredData({ page }: { page: PageKey }) {
  return (
    <script
      type="application/ld+json"
      // Static, developer-authored JSON — no user input reaches this string.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildGraph(page)) }}
    />
  );
}
