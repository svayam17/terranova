import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "@/components/SmartImage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { RunHead } from "@/components/Editorial";
import { ClipImage, Magnetic, Reveal, SplitText } from "@/components/motion";
import { formatDate, posts, publishedPosts } from "@/lib/blog";
import { absoluteUrl, breadcrumbJsonLd, pageMeta } from "@/lib/site";

// Stays out of search results until at least one post is approved (draft: false).
export const metadata = pageMeta({
  title: "Journal: Sourcing Guides for Flooring and Finishing Materials",
  description:
    "Practical guides from Terra Nova on specifying, sourcing and importing flooring, decking and finishing materials for hotels and developments in India.",
  path: "/testimonials-blog",
  noindex: publishedPosts.length === 0
});

export default function JournalPage() {
  const [featured, ...rest] = posts;

  return (
    <main className="bg-ivory text-charcoal">
      <JsonLd
        data={[
          breadcrumbJsonLd([["Journal", "/testimonials-blog"]]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Terra Nova Journal",
            url: absoluteUrl("/testimonials-blog"),
            blogPost: publishedPosts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              url: absoluteUrl(`/blog/${p.slug}`),
              datePublished: p.date
            }))
          }
        ]}
      />
      <Header variant="light" />

      <PageHero
        label="Journal & testimonials"
        lines={["Notes from the", "sourcing desk."]}
        aside={
          <p className="t-lead text-charcoal/75">
            Practical guides on specifying, sourcing and importing materials, written from the buyer&apos;s side of the table.
          </p>
        }
      />

      {/* ═══ Featured ════════════════════════════════════════ */}
      {featured && (
        <section className="frame pb-24 md:pb-32">
          <Link href={`/blog/${featured.slug}`} className="group grid-12 gap-y-10" data-cursor="Read">
            <div className="col-span-12 md:col-span-7">
              <ClipImage
                src={featured.cover}
                alt={featured.coverAlt}
                className="aspect-[4/3] transition-transform duration-[1.4s] ease-luxury"
                sizes="(min-width: 768px) 58vw, 100vw"
                from="left"
              />
            </div>
            <div className="col-span-12 flex flex-col justify-end md:col-span-4 md:col-start-9">
              <RunHead n="ii">Featured</RunHead>
              <p className="t-small mt-8 text-charcoal/55">
                <span className="text-bronze">{featured.category}</span> · <time dateTime={featured.date}>{formatDate(featured.date)}</time> ·{" "}
                {featured.readMinutes} min read
              </p>
              <h2 className="t-h2 mt-5 transition-colors duration-500 group-hover:text-bronze">{featured.title}</h2>
              <p className="t-body mt-6">{featured.excerpt}</p>
              <span className="link-u mt-8 self-start text-charcoal/80">
                Read the article <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* ═══ Index ═══════════════════════════════════════════ */}
      {rest.length > 0 && (
        <section className="frame pb-24 md:pb-36">
          <RunHead n="iii">Latest guides</RunHead>
          <ol className="mt-10 border-t border-charcoal/16">
            {rest.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.08} className="border-b border-charcoal/12">
                <Link href={`/blog/${p.slug}`} className="group grid grid-cols-12 items-center gap-x-6 gap-y-5 py-10 md:py-12" data-cursor="Read">
                  <span className="numeral col-span-2 text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-bronze md:col-span-1">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <div className="col-span-10 md:col-span-6">
                    <p className="t-small text-charcoal/55">
                      <span className="text-bronze">{p.category}</span> · <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readMinutes} min read
                    </p>
                    <h2 className="t-h3 mt-3 transition-colors duration-500 group-hover:text-bronze">{p.title}</h2>
                    <p className="t-body mt-4 max-w-xl">{p.excerpt}</p>
                  </div>
                  <div className="relative col-span-12 aspect-[4/3] overflow-hidden bg-sand md:col-span-4 md:col-start-8">
                    <Image
                      src={p.cover}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover transition-transform duration-[1.4s] ease-luxury group-hover:scale-105"
                    />
                  </div>
                  <ArrowUpRight
                    size={22}
                    className="hidden justify-self-end text-charcoal/35 md:col-span-1 md:col-start-12 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-bronze md:block"
                  />
                </Link>
              </Reveal>
            ))}
          </ol>
        </section>
      )}

      {/* ═══ Testimonials ════════════════════════════════════ */}
      <section className="frame pb-24 md:pb-36">
        <div className="on-dark relative overflow-hidden bg-charcoal p-8 text-ivory md:p-16">
          <div className="relative grid-12 gap-y-10">
            <div className="col-span-12 md:col-span-3">
              <RunHead n="iv">Testimonials</RunHead>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className="t-h1">
                <SplitText text="Client words, coming soon." />
              </h2>
              <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <p className="t-body measure">
                  We are gathering testimonials from the architects, developers and hotel teams we have sourced for.
                </p>
                <Magnetic>
                  <Link href="/projects" className="btn btn--light rounded-full !px-7">
                    See the projects <ArrowUpRight size={16} />
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
