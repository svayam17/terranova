import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ProjectsGallery from "@/components/ProjectsGallery";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/lib/content";
import { absoluteUrl, breadcrumbJsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Hotel, Resort & Residential Project References",
  description:
    "Materials Terra Nova has supplied: Cheval Blanc Randheli, Taj Goa, Hyatt Regency Dehradun, IHCL Jaagir Manor, Piramal Mumbai and more, from stone and wood flooring to decking and mosaics.",
  path: "/projects",
  image: "/projects/cheval-blanc-randheli.jpg"
});

export default function ProjectsPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <JsonLd
        data={[
          breadcrumbJsonLd([["Projects", "/projects"]]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Terra Nova project references",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${p.name}, ${p.location}`,
              url: absoluteUrl(`/projects/${p.slug}`)
            }))
          }
        ]}
      />
      <Header variant="light" />
      <PageHero label="Featured projects" lines={["Projects"]} indent={false} />
      <section className="frame pb-24 md:pb-36">
        <ProjectsGallery />
      </section>
      <Footer />
    </main>
  );
}
