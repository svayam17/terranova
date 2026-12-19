import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryDetailClient from "@/components/CategoryDetailClient";
import JsonLd from "@/components/JsonLd";
import { RunHead } from "@/components/Editorial";
import { collections } from "@/lib/content";
import { absoluteUrl, breadcrumbJsonLd, lower, orgId, pageMeta, projectsForCollection, site } from "@/lib/site";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const collection = collections.find((c) => c.slug === params.slug);
  if (!collection) return {};
  return pageMeta({
    title: `${collection.name} Supplier for Projects in India`,
    description:
      collection.detail.length < 110
        ? `${collection.detail} Sourced and imported by Terra Nova for projects in India.`
        : collection.detail,
    path: `/products/${collection.slug}`,
    image: collection.image,
    imageAlt: collection.name
  });
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const collection = collections.find((c) => c.slug === params.slug);
  if (!collection) return notFound();
  const related = projectsForCollection(collection);
  const types = collection.subCollections.length ? collection.subCollections.join(", ") : collection.name;

  return (
    <main className="bg-ivory text-charcoal">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            ["Products", "/products"],
            [collection.name, `/products/${collection.slug}`]
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${collection.name} | ${site.name}`,
            url: absoluteUrl(`/products/${collection.slug}`),
            description: collection.detail,
            about: { "@type": "Thing", name: collection.name },
            provider: { "@id": orgId },
            ...(collection.subCollections.length
              ? {
                  mainEntity: {
                    "@type": "ItemList",
                    itemListElement: collection.subCollections.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s }))
                  }
                }
              : {})
          }
        ]}
      />
      <Header variant="light" />
      <CategoryDetailClient collection={collection}>
        <section className="frame pb-24 md:pb-32">
          <div className="grid-12 gap-y-12 border-t border-charcoal/16 pt-14">
            <div className="col-span-12 md:col-span-6">
              <RunHead>Sourcing {lower(collection.name)}</RunHead>
              <h2 className="t-h2 mt-6">How Terra Nova sources {lower(collection.name)} for a project</h2>
              <p className="t-body mt-6 max-w-xl text-charcoal/80">
                Terra Nova sources {lower(types)} against the project&apos;s specification rather than from a fixed
                catalogue. We match the design intent, technical requirements, quantity, timeline and budget to the right
                manufacturer and country of origin, across 12+ sourcing countries including China, Indonesia, Vietnam,
                Malaysia, Thailand and selected European markets.
              </p>
              <p className="t-body mt-4 max-w-xl text-charcoal/80">
                Where needed we manage OEM customisation, quality control, import and supply to site. Share a BOQ,
                drawing or specification to start.
              </p>
              <Link href="/contact-us" className="btn mt-8 rounded-full !px-7">
                Enquire about {lower(collection.name)} <ArrowUpRight size={16} />
              </Link>
            </div>
            {related.length > 0 && (
              <div className="col-span-12 md:col-span-5 md:col-start-8">
                <RunHead>Supplied for</RunHead>
                <ul className="mt-6 border-t border-charcoal/12">
                  {related.map((p) => (
                    <li key={p.slug} className="border-b border-charcoal/12">
                      <Link href={`/projects/${p.slug}`} className="group flex items-baseline justify-between gap-6 py-5">
                        <span>
                          <span className="t-h3 block transition-colors group-hover:text-bronze">{p.name}</span>
                          <span className="t-small mt-1 block text-charcoal/55">
                            {p.productUsed} · {p.location}
                          </span>
                        </span>
                        <ArrowUpRight size={18} className="shrink-0 text-charcoal/40 transition-colors group-hover:text-bronze" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </CategoryDetailClient>
      <Footer />
    </main>
  );
}
