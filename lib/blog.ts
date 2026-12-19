/* Blog posts as structured content. Each body is a list of blocks, so the
   article page can lay them out (and give search engines clean HTML) without
   a CMS. `draft: true` keeps a post out of Google, the sitemap and llms.txt
   until its text has been approved. */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  updated?: string;
  readMinutes: number;
  author: string;
  cover: string;
  coverAlt: string;
  coverCredit?: string;
  summary: string[]; // "In short" points at the top
  body: Block[];
  faqs: { q: string; a: string }[];
  relatedProjects: string[]; // project slugs
  relatedCollection?: string; // collection slug
  draft?: boolean;
};

export const posts: Post[] = [
  {
    slug: "engineered-vs-solid-wood-flooring-for-hotels",
    title: "Engineered or solid wood flooring for hotels: how to specify it",
    excerpt:
      "Solid wood has the romance; engineered wood has the stability. A buyer's guide to choosing between them for guest rooms, corridors and lobbies in India's climate.",
    category: "Wood flooring",
    date: "2026-12-10",
    readMinutes: 6,
    author: "Terra Nova sourcing team",
    cover: "/projects/taj-cidade-de-goa.jpg",
    coverAlt: "Taj Cidade de Goa, where Terra Nova supplied engineered wood flooring",
    coverCredit: "Taj Hotels",
    summary: [
      "Engineered wood is the safer default for hotels in humid or air-conditioned Indian interiors, because its layered core moves less with moisture.",
      "Solid wood suits smaller, climate-stable rooms where the floor may be sanded and refinished several times over its life.",
      "Specify the wear layer, core, finish and installation method, not just the species and colour."
    ],
    body: [
      {
        type: "p",
        text: "Few materials change how a hotel room feels as quickly as a timber floor. It warms the acoustics, softens the light and tells guests the room was considered. But the choice between engineered and solid wood is rarely about looks. Both can be the same species, the same colour and the same plank width. The difference is in how the board is built, and that decides how it behaves in a building that runs air conditioning for most of the year."
      },
      { type: "h2", id: "difference", text: "What is the difference?" },
      {
        type: "p",
        text: "Solid wood flooring is cut from a single piece of timber, top to bottom. Engineered wood flooring has a real-wood top layer, often called the wear layer, bonded to a core of cross-laid plywood or other stable timber layers. Because the layers run in different directions, the board resists the swelling and shrinking that moisture causes."
      },
      {
        type: "p",
        text: "From above, a well-made engineered board is indistinguishable from solid wood. The wear layer is the same oak, walnut or teak; only the construction underneath changes."
      },
      { type: "h2", id: "climate", text: "Why climate decides most hotel specifications" },
      {
        type: "p",
        text: "Timber is hygroscopic: it takes on and gives off moisture until it matches the air around it. Coastal and monsoon climates swing in humidity, while guest rooms often move between a sealed, air-conditioned state and an open balcony door. Solid boards respond to those swings by cupping, gapping or crowning. Engineered boards move too, but far less."
      },
      {
        type: "callout",
        title: "A practical rule",
        text: "Where a room sees large humidity swings, sits over a concrete slab, or uses underfloor services, start from engineered wood and only move to solid if there is a clear reason."
      },
      { type: "h2", id: "where", text: "Where each one works best" },
      {
        type: "list",
        items: [
          "Guest rooms and suites: engineered, for stability across air-conditioned and open-door conditions.",
          "Corridors: engineered or a robust laminate, since traffic and trolley wear are concentrated.",
          "Lobbies and restaurants: engineered with a thicker wear layer, or stone where footfall is heaviest.",
          "Heritage or boutique properties: solid wood, where the floor is part of the building's character and can be refinished over decades.",
          "Curved or radiused rooms: curved engineered boards, made to the room's geometry."
        ]
      },
      {
        type: "quote",
        text: "The best specification is the one the floor can live with for ten years, not the one that looks best on installation day."
      },
      { type: "h2", id: "specify", text: "What to put in the specification" },
      {
        type: "p",
        text: "A specification that only says \"oak, natural, 190 mm\" leaves most of the performance to chance. Ask for these as a minimum, and confirm each against a sample before ordering."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Construction: solid, or engineered with the total thickness and the wear-layer thickness stated.",
          "Species, grade and character: how many knots and colour variations are acceptable.",
          "Finish: oil or lacquer, sheen level, and whether it is factory-finished.",
          "Moisture content at dispatch, and how long the boards must acclimatise on site.",
          "Installation: floating, glued down or nailed, plus the underlay or adhesive system.",
          "Fire and slip ratings, where the project or the operator's brand standard requires them.",
          "Maintenance: the cleaning products and the refinishing cycle the operator should plan for."
        ]
      },
      { type: "h2", id: "cost", text: "Cost and lifespan" },
      {
        type: "p",
        text: "Solid wood can be sanded and refinished more times, which is the argument for its lifespan. In practice, hotel floors are usually replaced during renovation cycles before a thick engineered wear layer is worn through. That makes engineered wood the more economical choice for most hospitality projects once installation risk and maintenance are included."
      },
      {
        type: "p",
        text: "Prices vary widely with species, grade, plank size and origin, so compare quotations on the same specification rather than on the price per square metre alone."
      }
    ],
    faqs: [
      {
        q: "Is engineered wood flooring real wood?",
        a: "Yes. The surface layer is real timber, such as oak or walnut, bonded to a stable multi-layer core. It looks and feels like solid wood from above."
      },
      {
        q: "Can engineered wood be used in coastal hotels in India?",
        a: "It is usually the better choice there, because its cross-laid core moves less than solid wood when humidity changes. Acclimatisation and a correct installation system still matter."
      },
      {
        q: "Can engineered wood be sanded?",
        a: "Yes, if the wear layer is thick enough. The thicker the wear layer, the more times it can be refinished."
      }
    ],
    relatedProjects: ["taj-cidade-de-goa", "jaagir-manor-dudhwa", "piramal-mahalaxmi"],
    relatedCollection: "wood-flooring",
    draft: true
  },
  {
    slug: "importing-finishing-materials-to-india-checklist",
    title: "Importing finishing materials to India: a project buyer's checklist",
    excerpt:
      "From the first sample to the delivery truck, the steps that decide whether an imported floor arrives on time, on specification and on budget.",
    category: "Sourcing",
    date: "2026-12-06",
    readMinutes: 7,
    author: "Terra Nova sourcing team",
    cover: "/projects/hyatt-regency-dehradun.jpg",
    coverAlt: "Hyatt Regency Dehradun, where Terra Nova supplied glass mosaics",
    coverCredit: "Hyatt Newsroom",
    summary: [
      "Most import delays start before production, with unclear specifications or unapproved samples.",
      "Plan the lead time as five parts: approval, production, inspection, shipping and clearance.",
      "Lock the paperwork early: commercial invoice, packing list, bill of lading and, where relevant, a certificate of origin."
    ],
    body: [
      {
        type: "p",
        text: "Importing a material for a project is not the same as buying from a warehouse. The product may not exist yet; it is made to your specification, in a factory you may never visit, and shipped across an ocean to a site that is waiting for it. Every step can be planned, and most problems can be seen coming. This is the checklist we work through on each requirement."
      },
      { type: "h2", id: "before", text: "1. Before you place the order" },
      {
        type: "list",
        items: [
          "Fix the specification in writing: dimensions, grade, finish, performance standards and tolerances.",
          "Approve a physical sample, and keep a signed counter-sample for comparison at delivery.",
          "Confirm quantities with wastage allowance agreed with the installer.",
          "Agree the commercial terms: price basis (for example ex-works, FOB or CIF), payment stages and currency."
        ]
      },
      {
        type: "callout",
        title: "Why the counter-sample matters",
        text: "A signed sample kept on both sides turns a disagreement about colour or grade into a simple comparison, rather than a debate."
      },
      { type: "h2", id: "lead-time", text: "2. Build the lead time in five parts" },
      {
        type: "p",
        text: "A single \"lead time\" figure hides where the risk is. Break it down so each part can be tracked and, if needed, protected."
      },
      {
        type: "table",
        caption: "The five parts of an import lead time",
        head: ["Stage", "What happens", "What usually delays it"],
        rows: [
          ["Approval", "Samples, drawings and specification signed off", "Late design changes, multiple sample rounds"],
          ["Production", "The factory makes the order", "Factory capacity, raw material availability"],
          ["Inspection", "Quality checked before dispatch", "Rework if the batch does not match the sample"],
          ["Shipping", "Sea or air freight to an Indian port", "Vessel schedules, transhipment, port congestion"],
          ["Clearance and delivery", "Customs, duties and transport to site", "Incomplete documents, site not ready to receive"]
        ]
      },
      { type: "h2", id: "quality", text: "3. Inspect before it ships, not after it lands" },
      {
        type: "p",
        text: "Once a container is on the water, fixing a quality problem becomes slow and expensive. A pre-shipment inspection compares the finished batch with the approved sample: dimensions, colour range, finish, moisture content for timber, and packing. Photographs and a short report let the project team approve dispatch with confidence."
      },
      { type: "h2", id: "documents", text: "4. Get the paperwork right" },
      {
        type: "list",
        items: [
          "Commercial invoice and packing list that match each other and the goods.",
          "Bill of lading (or airway bill) for the shipment.",
          "Certificate of origin, which can matter where a trade agreement applies to the source country.",
          "For timber packaging, treatment and marking to the international ISPM 15 standard.",
          "Any test reports or certificates the project specification calls for."
        ]
      },
      {
        type: "p",
        text: "Duties and taxes depend on the product's classification and origin, so confirm them with your customs broker for each item rather than relying on a past shipment."
      },
      { type: "h2", id: "site", text: "5. Prepare the site to receive it" },
      {
        type: "p",
        text: "Materials that arrive before the site is ready are at risk of damage, theft or moisture. Agree a delivery window, a dry and secure storage area, and who checks the delivery against the packing list and counter-sample."
      },
      {
        type: "quote",
        text: "Start with one requirement. The process is the same whether it is one container or twenty."
      }
    ],
    faqs: [
      {
        q: "How long does it take to import flooring to India?",
        a: "It depends on whether the product is stocked or made to order, the source country and the shipping route. Plan it as approval, production, inspection, shipping and clearance, and ask for each stage separately."
      },
      {
        q: "Who handles customs clearance?",
        a: "A licensed customs broker usually files the clearance. A sourcing partner can coordinate the broker, documents and transport to site so the project team has one point of contact."
      },
      {
        q: "Can I import a single product for one project?",
        a: "Yes. Many projects start with one material, such as a feature floor or a mosaic, and add others later."
      }
    ],
    relatedProjects: ["hyatt-regency-dehradun", "cheval-blanc-randheli", "taj-convention-goa"],
    draft: true
  },
  {
    slug: "wpc-thermo-wood-or-hardwood-decking-for-coastal-resorts",
    title: "WPC, thermo wood or hardwood: choosing decking for coastal resorts",
    excerpt:
      "Salt, sun and monsoon test outdoor floors harder than anywhere indoors. How the three main decking families compare, and where each belongs.",
    category: "Outdoor flooring",
    date: "2026-11-28",
    readMinutes: 5,
    author: "Terra Nova sourcing team",
    cover: "/projects/taj-convention-goa.jpg",
    coverAlt: "Deck terrace at Taj Convention Goa at sunset",
    coverCredit: "Taj Hotels",
    summary: [
      "WPC decking is the lowest-maintenance option and keeps a consistent colour.",
      "Thermo wood gives a natural timber look with improved stability, and weathers to silver unless oiled.",
      "Dense hardwoods are the most premium and durable, but need the most care and responsible sourcing."
    ],
    body: [
      {
        type: "p",
        text: "A resort deck is where guests spend their best hours: the pool edge, the sunset terrace, the walkway to the beach. It is also where a floor meets intense sun, salt air, standing water and the full force of the monsoon. The right decking depends on how the space looks, how it is used, and how much maintenance the operator will realistically carry out."
      },
      { type: "h2", id: "options", text: "The three main options" },
      { type: "h3", text: "WPC (wood plastic composite)" },
      {
        type: "p",
        text: "WPC boards combine wood fibres with polymer. They do not need oiling, resist rot and insects, and keep a consistent colour across a large area. Capped or co-extruded boards add a protective outer shell for better stain and fade resistance."
      },
      { type: "h3", text: "Thermo wood" },
      {
        type: "p",
        text: "Thermally modified timber is real wood heated in a controlled process that changes its structure. It becomes more stable and more resistant to decay, without chemical treatment. Left untreated it weathers to a soft silver-grey; regular oiling keeps its warmer tone."
      },
      { type: "h3", text: "Solid hardwood" },
      {
        type: "p",
        text: "Dense tropical hardwoods offer the richest look and a long service life. They are heavier, cost more, and need periodic cleaning and oiling to keep their colour. Ask for evidence of legal and responsible sourcing for any hardwood species."
      },
      {
        type: "table",
        caption: "How the decking options compare",
        head: ["", "WPC", "Thermo wood", "Hardwood"],
        rows: [
          ["Look", "Uniform, wood-like", "Natural timber", "Rich natural timber"],
          ["Maintenance", "Low: cleaning only", "Medium: oiling to keep colour", "Higher: cleaning and oiling"],
          ["Colour over time", "Stable", "Silvers unless oiled", "Silvers unless oiled"],
          ["Surface heat in sun", "Can run warm, especially dark colours", "Moderate", "Moderate"],
          ["Best for", "Pool surrounds, large terraces", "Boardwalks, natural settings", "Signature spaces"]
        ]
      },
      {
        type: "callout",
        title: "Bare feet test",
        text: "Around pools, choose lighter colours and ask for a slip rating suited to wet, barefoot use. Darker boards of any material get hot in direct sun."
      },
      { type: "h2", id: "coastal", text: "What changes near the sea" },
      {
        type: "list",
        items: [
          "Use stainless steel fixings of a marine-appropriate grade; ordinary steel stains and fails in salt air.",
          "Leave ventilation under the deck so boards can dry after rain.",
          "Allow for expansion gaps as specified by the manufacturer, which differ between WPC and timber.",
          "Plan drainage so water does not sit under or on the boards through the monsoon."
        ]
      },
      { type: "h2", id: "choose", text: "How to choose" },
      {
        type: "p",
        text: "Start with the maintenance the operator will actually do. If the answer is \"very little\", WPC is the safe choice. If the setting calls for real timber and a silver patina is welcome, thermo wood is a strong option. Reserve hardwood for the spaces that define the property, with a maintenance plan agreed from the start."
      }
    ],
    faqs: [
      {
        q: "Is WPC decking good for swimming pool areas?",
        a: "Yes, it is widely used around pools because it resists moisture and needs little maintenance. Choose a lighter colour and a suitable slip rating for wet, barefoot areas."
      },
      {
        q: "Does thermo wood need oiling?",
        a: "Not for durability, but it will weather to silver-grey without it. Oil it regularly if you want to keep the original warm colour."
      },
      {
        q: "Which decking lasts longest by the sea?",
        a: "All three can perform well with correct fixings, ventilation and drainage. Dense hardwood and good-quality capped WPC are typically the most durable, but installation details matter as much as the material."
      }
    ],
    relatedProjects: ["taj-convention-goa", "glamping-resort-mulshi"],
    relatedCollection: "outdoor-flooring",
    draft: true
  }
];

export const publishedPosts = posts.filter((p) => !p.draft);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// "2026-12-10" → "10 December 2026" (fixed format, same on server and browser)
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
