import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, orgId, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us: Send a Requirement, BOQ or Drawing",
  description: `Talk to ${site.director}, Director of Terra Nova, about sourcing flooring, decking, cladding or other finishing materials. Call ${site.phone} or email ${site.email}.`,
  path: "/contact-us"
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "ContactPage", url: `${site.url}/contact-us`, about: { "@id": orgId } },
          breadcrumbJsonLd([["Contact", "/contact-us"]])
        ]}
      />
      {children}
    </>
  );
}
