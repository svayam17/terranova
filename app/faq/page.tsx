import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { RunHead } from "@/components/Editorial";
import { faqs } from "@/lib/faq";
import { breadcrumbJsonLd, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Sourcing & Import FAQs: Flooring and Finishing Materials",
  description:
    "Answers on what Terra Nova sources, which countries it imports from, BOQ-based sourcing, OEM products, import and delivery to site, and how to start a requirement.",
  path: "/faq"
});

export default function FaqPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <JsonLd
        data={[
          breadcrumbJsonLd([["FAQ", "/faq"]]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a }
            }))
          }
        ]}
      />
      <Header variant="light" />

      <PageHero
        label="Questions & answers"
        lines={["Sourcing, answered", "plainly."]}
        aside={
          <p className="t-lead text-charcoal/75">
            What we source, where it comes from, and how a requirement becomes a delivered material.
          </p>
        }
      />

      {/* Answers sit in the HTML (native details/summary), so they are readable without JavaScript. */}
      <section className="frame pb-24 md:pb-36">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 md:col-span-3">
            <RunHead n="ii">Frequently asked</RunHead>
          </div>
          <div className="col-span-12 border-t border-charcoal/16 md:col-span-9">
            {faqs.map((f, i) => (
              <details key={f.q} className="group border-b border-charcoal/12" open={i < 3}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-8 py-7 [&::-webkit-details-marker]:hidden">
                  <h2 className="t-h3">{f.q}</h2>
                  <Plus size={20} className="mt-1 shrink-0 text-bronze transition-transform duration-500 group-open:rotate-45" />
                </summary>
                <p className="t-body max-w-2xl pb-8 text-charcoal/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/50">
        <div className="frame flex flex-col justify-between gap-10 py-20 md:flex-row md:items-end md:py-28">
          <div>
            <RunHead>Still have a question?</RunHead>
            <p className="t-display mt-6">Ask {site.director.split(" ")[0]} directly.</p>
          </div>
          <Link href="/contact-us" className="btn rounded-full !px-7">
            Contact Us <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
