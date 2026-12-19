import { collections, projects } from "@/lib/content";
import { faqs } from "@/lib/faq";
import { publishedPosts } from "@/lib/blog";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

// Plain-text summary of the site for AI assistants (llmstxt.org format).
export function GET() {
  const lines = [
    `# ${site.name} (${site.legalName})`,
    "",
    `> ${site.description}`,
    "",
    `Contact: ${site.director}, Director. Phone ${site.phone}. Email ${site.email}. Based in ${site.region}, India.`,
    "",
    "## Key pages",
    `- [About Terra Nova](${absoluteUrl("/about-us")}): history since 2001, GS Stones and GS Woods, and the requirement-first approach`,
    `- [Services](${absoluteUrl("/services")}): sourcing, OEM manufacturing, quality control, import, supply and execution`,
    `- [Products](${absoluteUrl("/products")}): all material collections`,
    `- [Projects](${absoluteUrl("/projects")}): hotel, resort and residential references`,
    `- [FAQ](${absoluteUrl("/faq")}): answers to common sourcing and import questions`,
    `- [Contact](${absoluteUrl("/contact-us")}): send a requirement, BOQ or drawing`,
    "",
    "## Material collections",
    ...collections.map(
      (c) => `- [${c.name}](${absoluteUrl(`/products/${c.slug}`)}): ${c.detail}${c.subCollections.length ? ` Includes ${c.subCollections.join(", ")}.` : ""}`
    ),
    "",
    "## Project references",
    ...projects.map((p) => `- [${p.name}, ${p.location}](${absoluteUrl(`/projects/${p.slug}`)}): ${p.productUsed}. ${p.description}`),
    "",
    ...(publishedPosts.length
      ? ["## Guides", ...publishedPosts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`), ""]
      : []),
    "## Frequently asked questions",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""])
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" }
  });
}
