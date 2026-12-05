import {
  blackstudio,
  blackmotion,
  oktha,
  redistrict,
  opaline,
  ngwarung,
  scaffld,
  thesavanna,
  oriri,
  pawon,
  polykromy,
} from "../assets";

// How each project came about. Shown next to the title so visitors can tell real work from concepts.
export const KIND_LABEL = {
  "in-house": "In-house work",
  own: "Own brand",
  concept: "Concept",
};

// Order matters: work for real businesses first, then my own brand, then concepts.
// `caseStudy` is the slug of a page under /work (see data/caseStudies.js).
export const data = [
  {
    id: "thesavanna",
    image: thesavanna,
    title: "The Savanna",
    link: "https://thesavanna.id",
    kind: "in-house",
    caseStudy: "the-savanna",
    built:
      "Bilingual property website for a villa development in Batu, with separate paths for investors and guests, villa details, a guide to nearby attractions, and WhatsApp contact throughout.",
  },
  {
    id: "blackstudio",
    image: blackstudio,
    title: "Blackstudio",
    link: "https://blackstudio.id",
    kind: "in-house",
    caseStudy: "blackstudio",
    built:
      "Landing page for a creative production house, engineered end to end with custom motion, section-based navigation, and a portfolio browsable by theme.",
  },
  {
    id: "blackmotion",
    image: blackmotion,
    title: "Blackmotion",
    link: "https://blackmotion.id",
    kind: "in-house",
    caseStudy: "blackmotion",
    built:
      "Interactive campaign landing page for a design and motion studio, with advanced transitions and floating 3D cards.",
  },
  {
    id: "scaffld",
    image: scaffld,
    title: "Scaffld",
    link: "https://scaffld.github.io/scaffld",
    kind: "own",
    built: "Studio website with a bold Swiss-style layout, oversized type, and scroll-driven motion.",
  },
  {
    id: "opaline",
    image: opaline,
    title: "Opaline",
    link: "https://opaline-official.netlify.app",
    kind: "concept",
    built:
      "Landing page for a digital wedding invitation studio, with editorial typography and layered photo composition.",
  },
  {
    id: "ngwarung",
    image: ngwarung,
    title: "NGwarung",
    link: "https://ngwarung.vercel.app",
    kind: "concept",
    built:
      "Product landing page for an offline-first POS and inventory app for small warungs, with an interactive cashier demo.",
  },
  {
    id: "oriri",
    image: oriri,
    title: "Oriri",
    link: "https://oririphotobooth.vercel.app",
    kind: "concept",
    built:
      "Photobooth SaaS for event vendors: a branded booth that runs from any laptop, QR-code photo strips, and a dashboard for each event's gallery.",
  },
  {
    id: "polykromy",
    image: polykromy,
    title: "Polykromy",
    link: "https://imamaffandi.github.io/polykromy/",
    kind: "concept",
    built:
      "Website for an independent Roblox game studio, with pixel typography, halftone graphics, and a guide character.",
  },
  {
    id: "pawon-kemepyar",
    image: pawon,
    title: "Pawon Kemepyar",
    link: "https://pawonkemepyar.netlify.app",
    kind: "concept",
    built:
      "Restaurant website for a Javanese and Nusantara kitchen, with editorial typography, a full menu, gallery, and reservations.",
  },
  {
    id: "oktha-viano",
    image: oktha,
    title: "Oktha Viano",
    link: "https://okthaviano.netlify.app",
    kind: "concept",
    built: "Portfolio website for a video creator, with a subtle motion system and polished transitions.",
  },
  {
    id: "reignite-district",
    image: redistrict,
    title: "Reignite District",
    link: "https://reignitedistrict.netlify.app/",
    kind: "concept",
    built: "Streetwear e-commerce landing page with an admin panel for managing products.",
  },
];
