import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import { projects, subcollectionDetails } from "@/lib/content";
import JsonLd from "@/components/JsonLd";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  collectionForProject,
  orgId,
  pageMeta,
  lower,
  placeShort
} from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectHero from "@/components/ProjectHero";
import { RunHead } from "@/components/Editorial";
import { Magnetic, Reveal, ScrollWords, Stagger } from "@/components/motion";

const legacyProjectSlugs: Record<string, string> = {
  "the-house-of-grain": "paradise-developers"
};

export function generateStaticParams() {
  return [
    ...projects.map((project) => ({ slug: project.slug })),
    ...Object.keys(legacyProjectSlugs).map((slug) => ({ slug }))
  ];
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return {};
  return pageMeta({
    title: project.name.includes(placeShort(project.location))
      ? `${project.name}: ${project.productUsed}`
      : `${project.name}, ${placeShort(project.location)}: ${project.productUsed}`,
    description: `${project.description} Sourced and supplied by Terra Nova, ${project.location}.`,
    path: `/projects/${project.slug}`,
    image: project.image,
    imageAlt: project.name
  });
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const legacySlug = legacyProjectSlugs[params.slug];
  if (legacySlug) permanentRedirect(`/projects/${legacySlug}`);

  const index = projects.findIndex((item) => item.slug === params.slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const collection = collectionForProject(project);
  // Spec line for the product if we have one, matched loosely ("Glass Mosaics" → "Glass Mosaic").
  const spec = Object.entries(subcollectionDetails).find(([name]) =>
    project.productUsed.toLowerCase().includes(name.toLowerCase().replace(/s$/, ""))
  )?.[1].spec;
  const sameCategory = projects.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 3);

  // Empty fields (e.g. year) are omitted rather than shown blank.
  const facts = [
    ["Name", project.name],
    ["Location", project.location],
    ["Year of Project", project.year],
    ["Product Used", project.productUsed],
    ["Category", project.category]
  ].filter(([, value]) => value);

  return (
    <main className="bg-ivory text-charcoal">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            ["Projects", "/projects"],
            [project.name, `/projects/${project.slug}`]
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${absoluteUrl(`/projects/${project.slug}`)}#project`,
            name: `${project.name}: ${project.productUsed}`,
            headline: `${project.productUsed} for ${project.name}`,
            description: project.description,
            url: absoluteUrl(`/projects/${project.slug}`),
            image: absoluteUrl(project.image),
            genre: "Project reference",
            about: [
              { "@type": "Place", name: project.name, address: project.location },
              { "@type": "Thing", name: project.productUsed }
            ],
            locationCreated: { "@type": "Place", name: project.location },
            creator: { "@id": orgId },
            ...(project.photoCredit
              ? { "image": { "@type": "ImageObject", url: absoluteUrl(project.image), creditText: project.photoCredit } }
              : {})
          }
        ]}
      />
      <Header variant="dark" />

      <ProjectHero
        name={project.name}
        image={project.image}
        kicker={`Featured project${project.year ? ` / ${project.year}` : ""}`}
        location={project.location}
        product={project.productUsed}
      />

      <section className="frame spread">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 md:col-span-7">
            <Reveal><RunHead n="i">Project information</RunHead></Reveal>
            <ScrollWords text="A resolved material palette for a specific atmosphere." className="t-h1 mt-8" />
            <Reveal delay={0.1}>
              <p className="t-lead dropcap mt-12 max-w-xl text-charcoal/80">{project.description}</p>
            </Reveal>
          </div>
          <Stagger className="col-span-12 self-end border-t border-charcoal/16 md:col-span-4 md:col-start-9" gap={0.08} y={16}>
            {facts.map(([label, value]) => (
              <div key={label} className="border-b border-charcoal/12 py-5">
                <p className="t-small text-charcoal/55">{label}</p>
                <p className="t-h3 mt-2">{value}</p>
              </div>
            ))}
            {project.photoCredit ? (
              <p className="t-small pt-5 text-charcoal/50">Photo: {project.photoCredit}</p>
            ) : null}
          </Stagger>
        </div>
      </section>

      {/* Plain-language summary plus links into the matching collection and related work */}
      <section className="frame pb-24 md:pb-32">
        <div className="grid-12 gap-y-12 border-t border-charcoal/16 pt-14">
          <div className="col-span-12 md:col-span-6">
            <RunHead>What Terra Nova supplied</RunHead>
            <h2 className="t-h2 mt-6">
              {project.productUsed} for {project.name}
            </h2>
            <p className="t-body mt-6 max-w-xl text-charcoal/80">
              Terra Nova sourced and supplied {lower(project.productUsed)} for {project.name} in {project.location}.
              {spec ? ` ${spec}` : ""} The material was matched to the project&apos;s design intent, technical
              requirements and budget, then procured and delivered through Terra Nova&apos;s sourcing network.
            </p>
            {collection && (
              <Link href={`/products/${collection.slug}`} className="link-u mt-8 inline-flex text-charcoal/75">
                See the {lower(collection.name)} collection <ArrowUpRight size={14} />
              </Link>
            )}
          </div>
          {sameCategory.length > 0 && (
            <div className="col-span-12 md:col-span-5 md:col-start-8">
              <RunHead>More {lower(project.category)} projects</RunHead>
              <ul className="mt-6 border-t border-charcoal/12">
                {sameCategory.map((p) => (
                  <li key={p.slug} className="border-b border-charcoal/12">
                    <Link href={`/projects/${p.slug}`} className="group flex items-baseline justify-between gap-6 py-5">
                      <span>
                        <span className="t-h3 block transition-colors group-hover:text-bronze">{p.name}</span>
                        <span className="t-small mt-1 block text-charcoal/55">{p.productUsed} · {p.location}</span>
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

      <section className="bg-sand/50">
        <div className="frame flex flex-col justify-between gap-10 py-20 md:flex-row md:items-end md:py-28">
          <div>
            <RunHead>Project sourcing</RunHead>
            <h2 className="t-display mt-6">Plan a similar surface story.</h2>
          </div>
          <Magnetic>
            <Link href="/contact-us" className="btn rounded-full !px-7">
              Contact Us <ArrowUpRight size={16} />
            </Link>
          </Magnetic>
        </div>
      </section>

      <Link href={`/projects/${next.slug}`} data-cursor="Next" className="group relative block overflow-hidden bg-charcoal text-ivory">
        <Image
          src={next.image}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover opacity-30 transition-all duration-[1.4s] ease-luxury group-hover:scale-100 group-hover:opacity-55"
        />
        <div className="frame relative flex items-end justify-between gap-6 py-24 md:py-36">
          <div>
            <p className="t-small text-sand">Next project</p>
            <p className="t-display mt-6">{next.name}</p>
            <p className="t-small mt-4 text-ivory/60">{next.location}</p>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ivory/40 transition-all duration-500 group-hover:bg-ivory group-hover:text-charcoal md:h-20 md:w-20">
            <ArrowUpRight size={22} />
          </span>
        </div>
      </Link>

      <Footer />
    </main>
  );
}
