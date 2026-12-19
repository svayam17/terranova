import { collections, projects } from "@/lib/content";
import { lower, site } from "@/lib/site";

/* Shared between the slide-in card (browser) and /api/enquiry (server). */

export const materialOptions = [...collections.map((c) => c.name), "Something else"];

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
// 8 to 15 digits once spaces, dashes, brackets and a leading + are removed.
export const isPhone = (v: string) => /^\+?[\d\s\-()]{8,20}$/.test(v) && v.replace(/\D/g, "").length >= 8 && v.replace(/\D/g, "").length <= 15;
export const isContact = (v: string) => isEmail(v.trim()) || isPhone(v.trim());

export type EnquiryContext = {
  kicker: string;
  headline: string;
  material?: string; // a materialOptions entry to preselect
  subject?: string; // what the visitor was looking at, for the email and WhatsApp text
};

/* Card wording for the page the visitor is reading. null = never show. */
export function enquiryContextFor(pathname: string): EnquiryContext | null {
  if (pathname.startsWith("/contact-us") || pathname.startsWith("/api")) return null;

  const project = pathname.startsWith("/projects/") && projects.find((p) => pathname === `/projects/${p.slug}`);
  if (project) {
    return {
      kicker: "Similar requirement?",
      headline: `Need ${lower(project.productUsed)} like ${project.name}?`,
      material: collections.find((c) => c.name === project.category)?.name,
      subject: `${project.name} (${project.productUsed})`
    };
  }

  const collection = pathname.startsWith("/products/") && collections.find((c) => pathname === `/products/${c.slug}`);
  if (collection) {
    const lead = collection.subCollections[0] ?? collection.name;
    return {
      kicker: "Specs and sourcing",
      headline: `Get specs and sourcing options for ${lower(lead)}.`,
      material: collection.name,
      subject: collection.name
    };
  }

  if (pathname.startsWith("/faq")) {
    return { kicker: "Still deciding?", headline: "Send us your BOQ and we'll suggest a sourcing route." };
  }

  return { kicker: "Start with one requirement", headline: "Tell us what your project needs." };
}

export function whatsappLink(ctx: EnquiryContext | null, extra?: { name?: string; material?: string; note?: string }) {
  const parts = [
    "Hi Amit,",
    ctx?.subject ? `I saw ${ctx.subject} on the Terra Nova website.` : "I found Terra Nova through your website.",
    extra?.material && extra.material !== "Something else" ? `I need ${lower(extra.material)}.` : "I have a requirement for my project.",
    extra?.note ? `Details: ${extra.note}` : "",
    extra?.name ? `- ${extra.name}` : ""
  ].filter(Boolean);
  return `https://wa.me/${site.phoneHref.replace("+", "")}?text=${encodeURIComponent(parts.join(" "))}`;
}

export const replyPromise = "Our team will get back to you within 2–3 working days.";
