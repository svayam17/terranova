import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import Image from "@/components/SmartImage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ArticleBody from "@/components/ArticleBody";
import ReadingProgress from "@/components/ReadingProgress";
import { RunHead } from "@/components/Editorial";
import { ClipImage, Magnetic, Reveal } from "@/components/motion";
import { collections, projects } from "@/lib/content";
import { formatDate, posts, type Post } from "@/lib/blog";
import { absoluteUrl, breadcrumbJsonLd, lower, orgId, pageMeta, site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};
  const meta = pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
    imageAlt: post.coverAlt,
    noindex: post.draft
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date, modifiedTime: post.updated ?? post.date }
  };
}

function articleJsonLd(post: Post) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.excerpt,
      image: absoluteUrl(post.cover),
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: { "@type": "Organization", name: post.author, url: site.url },
      publisher: { "@id": orgId },
      mainEntityOfPage: url,
      articleSection: post.category,
      inLanguage: "en-IN"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
    },
    breadcrumbJsonLd([
      ["Journal", "/testimonials-blog"],
      [post.title, `/blog/${post.slug}`]
    ])
  ];
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const index = posts.findIndex((p) => p.slug === params.slug);
  const post = posts[index];
  if (!post) notFound();

  const toc = post.body.filter((b): b is Extract<typeof b, { type: "h2" }> => b.type === "h2");
  const related = post.relatedProjects.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const collection = collections.find((c) => c.slug === post.relatedCollection);
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className="bg-ivory text-charcoal">
      <JsonLd data={articleJsonLd(post)} />
      <ReadingProgress />
      <Header variant="light" />

      {/* ═══ Title ═══════════════════════════════════════════ */}
      <header className="frame pb-14 pt-36 md:pb-20 md:pt-48">
        <Link href="/testimonials-blog" className="link-u text-charcoal/65">
          <ArrowLeft size={14} /> Journal
        </Link>
        <div className="grid-12 mt-12 gap-y-8">
          <div className="col-span-12 md:col-span-10">
            <p className="t-small flex flex-wrap items-center gap-x-3 gap-y-1 text-charcoal/55">
              <span className="text-bronze">{post.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readMinutes} min read</span>
            </p>
            <h1 className="mt-6 font-serif text-[clamp(2.6rem,6.2vw,6.4rem)] leading-[0.95] tracking-[-0.025em]">{post.title}</h1>
          </div>
          <p className="t-lead col-span-12 text-charcoal/75 md:col-span-6 md:col-start-7">{post.excerpt}</p>
        </div>
      </header>

      {/* ═══ Cover ═══════════════════════════════════════════ */}
      <figure className="frame">
        <ClipImage src={post.cover} alt={post.coverAlt} priority immediate className="aspect-[16/10] w-full md:aspect-[21/10]" />
        {post.coverCredit && <figcaption className="t-small mt-3 text-charcoal/45">Photo: {post.coverCredit}</figcaption>}
      </figure>

      {/* ═══ Article ═════════════════════════════════════════ */}
      <div className="frame grid-12 gap-y-12 py-20 md:py-28">
        <aside className="col-span-12 md:col-span-3">
          <div className="md:sticky md:top-32">
            <RunHead>In this article</RunHead>
            <ol className="mt-6 hidden space-y-3 md:block">
              {toc.map((h, i) => (
                <li key={h.id} className="flex gap-3 text-[0.9rem] leading-snug">
                  <span className="numeral text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${h.id}`} className="text-charcoal/65 transition-colors hover:text-charcoal">
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-10 hidden border-t border-charcoal/12 pt-6 md:block">
              <p className="t-small text-charcoal/50">Written by</p>
              <p className="mt-1 font-serif text-[1.25rem]">{post.author}</p>
              <p className="t-small mt-1 text-charcoal/50">{site.legalName}</p>
            </div>
          </div>
        </aside>

        <article className="col-span-12 md:col-span-7 md:col-start-5">
          {/* In short: the answer first, for readers and answer engines */}
          <section aria-label="In short" className="border-l-2 border-bronze bg-sand/35 px-7 py-8 md:px-9">
            <p className="t-small text-bronze">In short</p>
            <ul className="mt-4 space-y-3">
              {post.summary.map((s) => (
                <li key={s} className="font-serif text-[1.3rem] leading-[1.35] text-charcoal/90">
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-14">
            <ArticleBody blocks={post.body} />
          </div>

          {/* FAQ */}
          <section className="mt-24" aria-labelledby="post-faq">
            <h2 id="post-faq" className="t-h3">
              Questions buyers ask
            </h2>
            <div className="mt-8 border-t border-charcoal/16">
              {post.faqs.map((f) => (
                <details key={f.q} className="group border-b border-charcoal/12">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="t-h4">{f.q}</h3>
                    <Plus size={18} className="mt-1 shrink-0 text-bronze transition-transform duration-500 group-open:rotate-45" />
                  </summary>
                  <p className="pb-7 text-[1rem] leading-[1.8] text-charcoal/75">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Related work */}
          {related.length > 0 && (
            <section className="mt-24">
              <RunHead>From our projects</RunHead>
              <ul className="mt-6 border-t border-charcoal/12">
                {related.map((p) => (
                  <li key={p.slug} className="border-b border-charcoal/12">
                    <Link href={`/projects/${p.slug}`} className="group flex items-center gap-5 py-4">
                      <span className="relative h-16 w-20 shrink-0 overflow-hidden bg-sand">
                        <Image src={p.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </span>
                      <span className="flex-1">
                        <span className="t-h4 block transition-colors group-hover:text-bronze">{p.name}</span>
                        <span className="t-small mt-1 block text-charcoal/55">
                          {p.productUsed} · {p.location}
                        </span>
                      </span>
                      <ArrowUpRight size={18} className="shrink-0 text-charcoal/35 transition-colors group-hover:text-bronze" />
                    </Link>
                  </li>
                ))}
              </ul>
              {collection && (
                <Link href={`/products/${collection.slug}`} className="link-u mt-8 inline-flex text-charcoal/70">
                  See the {lower(collection.name)} collection <ArrowUpRight size={14} />
                </Link>
              )}
            </section>
          )}
        </article>
      </div>

      {/* ═══ CTA ═════════════════════════════════════════════ */}
      <section className="bg-sand/50">
        <div className="frame flex flex-col justify-between gap-10 py-20 md:flex-row md:items-end md:py-28">
          <div>
            <RunHead>Have a requirement like this?</RunHead>
            <p className="t-display mt-6 max-w-4xl">Send us the specification.</p>
          </div>
          <Magnetic>
            <Link href="/contact-us" className="btn rounded-full !px-7">
              Discuss your project <ArrowUpRight size={16} />
            </Link>
          </Magnetic>
        </div>
      </section>

      {/* ═══ More from the journal ═══════════════════════════ */}
      {more.length > 0 && (
        <section className="frame py-20 md:py-28">
          <RunHead>More from the journal</RunHead>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <Link href={`/blog/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image src={p.cover} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-luxury group-hover:scale-105" />
                  </div>
                  <p className="t-small mt-6 text-charcoal/55">
                    <span className="text-bronze">{p.category}</span> · {p.readMinutes} min read
                  </p>
                  <h3 className="t-h3 mt-3 transition-colors group-hover:text-bronze">{p.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <Footer cta={false} />
    </main>
  );
}
