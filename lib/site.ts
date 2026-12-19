import type { Metadata } from "next";
import { collections, projects, type Collection, type Project } from "@/lib/content";

/* Single source of truth for brand, contact and search-engine facts.
   Change a value here and it updates the footer, menu, structured data,
   sitemap and llms.txt together. */
export const site = {
  url: "https://terranovasourcing.in",
  name: "Terra Nova",
  legalName: "TerraNova Finishing Materials Pvt. Ltd.",
  alternateNames: ["TerraNova", "TerraNova Finishing Materials", "Terra Nova Sourcing"],
  tagline: "Project-led sourcing of imported flooring and finishing materials",
  description:
    "Terra Nova (TerraNova Finishing Materials Pvt. Ltd.) sources and imports flooring, decking, cladding, carpet, mosaics, roofing, marble and other finishing materials for hotels, residences and developments in India and overseas. It is built on international procurement experience that began in 2001 and continued through GS Stones and GS Woods, with sourcing across 12+ countries.",
  email: "amit@terranovasourcing.in",
  phone: "+91 98671 85966",
  phoneHref: "+919867185966",
  director: "Amit Mehta",
  region: "Maharashtra",
  country: "IN",
  experienceSince: 2001,
  sourcingCountries: ["China", "Indonesia", "Vietnam", "Malaysia", "Thailand", "Europe"],
  // Add the real profile URLs here; empty entries are not rendered anywhere.
  social: {
    instagram: "",
    linkedin: ""
  },
  ogImage: "/projects/hyatt-regency-dehradun.jpg"
};

export const absoluteUrl = (path = "/") => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

export const sameAs = Object.values(site.social).filter(Boolean);

export const orgId = `${site.url}/#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        legalName: site.legalName,
        alternateName: site.alternateNames,
        url: site.url,
        logo: absoluteUrl("/brand/terranova-mark-512.png"),
        image: absoluteUrl(site.ogImage),
        description: site.description,
        email: site.email,
        telephone: site.phone,
        address: { "@type": "PostalAddress", addressRegion: site.region, addressCountry: site.country },
        areaServed: ["India", "Maldives"],
        founder: { "@type": "Person", name: site.director, jobTitle: "Director" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: site.phone,
          email: site.email,
          areaServed: "IN",
          availableLanguage: ["English"]
        },
        knowsAbout: [
          "International sourcing",
          "Project procurement",
          "OEM manufacturing",
          "Import to India",
          ...collections.map((c) => c.name)
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Finishing material collections",
          itemListElement: collections.map((c) => ({
            "@type": "OfferCatalog",
            name: c.name,
            url: absoluteUrl(`/products/${c.slug}`),
            itemListElement: c.subCollections.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Product", name: s, category: c.name }
            }))
          }))
        },
        ...(sameAs.length ? { sameAs } : {})
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: site.alternateNames,
        publisher: { "@id": orgId },
        inLanguage: "en-IN"
      }
    ]
  };
}

export function breadcrumbJsonLd(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path)
    }))
  };
}

/* Projects and collections are linked to each other by category name. */
export const collectionForProject = (p: Project) => collections.find((c) => c.name === p.category);
export const projectsForCollection = (c: Collection) => projects.filter((p) => p.category === c.name);

/* Plain city / country label for titles ("Goa, India" → "Goa"). */
export const placeShort = (location: string) => {
  const parts = location.split(",").map((s) => s.trim());
  return parts.length > 1 && parts[parts.length - 1] === "India" ? parts[0] : parts[parts.length - 1];
};

/* Per-page metadata: title, description, canonical URL and link preview.
   Every indexable page should go through this so none inherits another's canonical. */
export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  absoluteTitle = false,
  noindex = false
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: shareTitle,
      description,
      images: [{ url: absoluteUrl(image ?? site.ogImage), alt: imageAlt ?? shareTitle }]
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [absoluteUrl(image ?? site.ogImage)] },
    ...(noindex ? { robots: { index: false, follow: true } } : {})
  };
}

/* Lowercase for mid-sentence use, keeping acronyms such as WPC, LVT and SPC. */
export const lower = (s: string) =>
  s
    .split(" ")
    .map((w) => (/^[A-Z]{2,}s?$/.test(w) ? w : w.toLowerCase()))
    .join(" ");
