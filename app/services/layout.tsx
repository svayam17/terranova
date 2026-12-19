import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, orgId, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Project Sourcing, OEM Manufacturing & Import Services",
  description:
    "Requirement-led sourcing for finishing materials: supplier and country evaluation, OEM manufacturing, quality control, import to India, supply and execution for hotels and developments.",
  path: "/services"
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Project sourcing and procurement of finishing materials",
  serviceType: "Sourcing and procurement",
  provider: { "@id": orgId },
  areaServed: { "@type": "Country", name: "India" },
  url: `${site.url}/services`,
  description:
    "Requirement-led sourcing, OEM manufacturing, quality control, international procurement, import, supply and project execution for flooring, decking, cladding, carpet, mosaics, roofing and stone."
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[serviceJsonLd, breadcrumbJsonLd([["Services", "/services"]])]} />
      {children}
    </>
  );
}
