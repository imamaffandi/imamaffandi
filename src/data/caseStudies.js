// Case study copy. Plain data with no asset imports, so scripts/prerender.mjs can read it from Node
// (images are mapped by `project` id in pages/CaseStudy.jsx).
// Only facts the user confirmed or that are visible on the live sites. There is no "Result" field:
// add one only when there is a real, approved result.

export const caseStudies = [
  {
    slug: "the-savanna",
    project: "thesavanna",
    title: "The Savanna",
    link: "https://thesavanna.id",
    summary:
      "A bilingual property website for The Savanna, a villa development in Batu, built to bring in both guests and investors.",
    problem:
      "The Savanna, a villa development in Batu by PT Loka Property Development, wanted to win more clients through its website: guests looking for a stay, and buyers looking at villa investment.",
    role: "Website development, in-house at The Savanna.",
    built: [
      "A website in Indonesian and English, with separate paths for investment and for booking a stay.",
      "Pages for investment, villas, a blog, and contact.",
      "A clear explanation of the managed-rental programme and on-site services for villa owners.",
      "A guide to nearby attractions with distances, plus map directions.",
      "WhatsApp contact throughout, so a visitor is always one tap from an inquiry.",
    ],
  },
  {
    slug: "blackstudio",
    project: "blackstudio",
    title: "Blackstudio",
    link: "https://blackstudio.id",
    summary:
      "A motion-rich landing page for Blackstudio, a creative production house in Batu, built to turn portfolio visitors into inquiries.",
    problem:
      "Blackstudio, a creative production house in Batu, wanted to win more clients through its website, with its services and production work presented in a way that reflects the quality of the studio.",
    role: "Website development, in-house at Blackstudio: built end to end, and maintained since.",
    built: [
      "A landing page with custom motion and section-based navigation.",
      "The four core services (photography, videography, graphic design, and motion graphics) presented up front.",
      "A portfolio visitors can browse by theme, from company profiles and brand campaigns to music videos and documentaries.",
      "A partners and clients section, the studio's address with a map link, and WhatsApp contact.",
    ],
  },
  {
    slug: "blackmotion",
    project: "blackmotion",
    title: "Blackmotion",
    link: "https://blackmotion.id",
    summary:
      "An interactive campaign landing page for Blackmotion, a design and motion studio, built to make a strong first impression and drive inquiries.",
    problem:
      "Blackmotion, a design and motion studio, wanted to win more clients through its website and give first-time visitors a memorable impression of its work.",
    role: "Website development, in-house at Blackmotion.",
    built: [
      "An interactive campaign landing page with advanced transitions and floating 3D cards.",
      "The studio's services (graphic design, motion design, illustration, and 3D work) laid out clearly.",
      "Project highlights, including festival and campaign work.",
      "A projects page and WhatsApp contact.",
    ],
  },
];

export const findCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug);
