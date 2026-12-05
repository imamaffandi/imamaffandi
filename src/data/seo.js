// Per-route metadata. Read by the app (title/description on client navigation)
// and by scripts/prerender.mjs, which writes a static HTML file per route at build time.
// No Vite-only imports (aliases, assets), so Node can load it without Vite.
import { caseStudies } from "./caseStudies.js";

export const SITE = {
  url: "https://imamaffandi.my.id",
  name: "Imam Affandi",
  title: "Creative Developer",
  image: "/og.jpg",
  imageAlt: "Imam Affandi, Creative Developer: a stone statue on a green field under a blue sky",
};

export const ROUTES = [
  {
    path: "/",
    file: "index.html",
    title: `${SITE.name} | ${SITE.title}`,
    description:
      "Imam Affandi is a Creative Developer in Indonesia building interactive, motion-rich websites. Browse selected projects and get in touch on WhatsApp.",
  },
  {
    path: "/profile",
    file: "profile.html",
    title: `Profile | ${SITE.name}, ${SITE.title}`,
    description:
      "About Imam Affandi, a Creative Developer based in Indonesia: what I build for clients, how I work, and how to get in touch.",
  },
  {
    path: "/terms",
    file: "terms.html",
    title: `Terms of Service | ${SITE.name}`,
    description: "Terms of service for website design and development work with Imam Affandi.",
  },
  // Case studies are flat files too (work/<slug>.html), so /work/<slug> loads with a 200
  ...caseStudies.map((study) => ({
    path: `/work/${study.slug}`,
    file: `work/${study.slug}.html`,
    title: `${study.title} case study | ${SITE.name}, ${SITE.title}`,
    description: study.summary,
  })),
];

export const NOT_FOUND = {
  path: null,
  file: "404.html",
  title: `Page not found | ${SITE.name}`,
  description: "This page doesn't exist.",
  noindex: true,
};

export const findRoute = (pathname) => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return ROUTES.find((route) => route.path === clean) ?? NOT_FOUND;
};
