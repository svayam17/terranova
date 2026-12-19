import Image from "@/components/SmartImage";
import type { Block } from "@/lib/blog";

/* Renders a post's blocks as plain, semantic HTML in the site's editorial type. */
export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  let firstParagraph = true;
  return (
    <div className="article">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p": {
            const drop = firstParagraph;
            firstParagraph = false;
            return (
              <p key={i} className={`mt-6 text-[1.05rem] leading-[1.85] text-charcoal/80 ${drop ? "dropcap" : ""}`}>
                {b.text}
              </p>
            );
          }
          case "h2":
            return (
              <h2 key={i} id={b.id} className="t-h3 mt-20 scroll-mt-32 first:mt-0">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="t-h4 mt-12">
                {b.text}
              </h3>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className="mt-8 border-t border-charcoal/12">
                {b.items.map((item, j) => (
                  <li key={j} className="flex gap-5 border-b border-charcoal/12 py-4 text-[1rem] leading-[1.75] text-charcoal/80">
                    <span className="numeral w-6 shrink-0 pt-[0.1rem] text-[1.15rem] leading-none text-bronze" aria-hidden="true">
                      {b.ordered ? String(j + 1).padStart(2, "0") : "—"}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </Tag>
            );
          }
          case "quote":
            return (
              <figure key={i} className="my-16 border-l border-bronze pl-6 md:-ml-12 md:pl-10">
                <blockquote className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] italic leading-[1.15] tracking-[-0.01em] text-charcoal">
                  {b.text}
                </blockquote>
                {b.cite && <figcaption className="t-small mt-5 text-charcoal/55">{b.cite}</figcaption>}
              </figure>
            );
          case "callout":
            return (
              <aside key={i} className="on-dark my-12 bg-charcoal p-8 text-ivory md:p-10">
                <p className="t-small text-sand">{b.title}</p>
                <p className="mt-4 font-serif text-[1.45rem] leading-[1.35] text-ivory/90">{b.text}</p>
              </aside>
            );
          case "table":
            return (
              <figure key={i} className="my-12">
                <div className="overflow-x-auto" data-lenis-prevent>
                  <table className="w-full min-w-[36rem] border-collapse text-left text-[0.9rem]">
                    <thead>
                      <tr className="border-b border-charcoal/30">
                        {b.head.map((h, j) => (
                          <th key={j} scope="col" className="py-3 pr-6 font-serif text-[1.15rem] font-normal text-charcoal">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((row, r) => (
                        <tr key={r} className="border-b border-charcoal/12 align-top">
                          {row.map((cell, c) =>
                            c === 0 ? (
                              <th key={c} scope="row" className="py-4 pr-6 font-medium text-charcoal/85">
                                {cell}
                              </th>
                            ) : (
                              <td key={c} className="py-4 pr-6 leading-[1.6] text-charcoal/70">
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <figcaption className="t-small mt-4 text-charcoal/50">{b.caption}</figcaption>
              </figure>
            );
          case "image":
            return (
              <figure key={i} className="my-14">
                <div className="relative aspect-[3/2] overflow-hidden bg-sand">
                  <Image src={b.src} alt={b.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
                </div>
                {b.caption && <figcaption className="t-small mt-3 text-charcoal/50">{b.caption}</figcaption>}
              </figure>
            );
        }
      })}
    </div>
  );
}
