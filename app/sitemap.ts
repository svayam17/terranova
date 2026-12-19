import type { MetadataRoute } from "next";
import { collections, projects } from "@/lib/content";
import { publishedPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "monthly",
    priority
  });

  return [
    page("/", 1),
    page("/about-us", 0.8),
    page("/services", 0.8),
    page("/products", 0.9),
    page("/projects", 0.9),
    page("/faq", 0.7),
    page("/contact-us", 0.7),
    ...collections.map((c) => page(`/products/${c.slug}`, 0.8)),
    ...projects.map((p) => page(`/projects/${p.slug}`, 0.7)),
    // The journal and its posts appear only once a post is approved (draft: false).
    ...(publishedPosts.length ? [page("/testimonials-blog", 0.6)] : []),
    ...publishedPosts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.6), lastModified: new Date(p.updated ?? p.date) }))
  ];
}
