import { blackmotion, blackstudio, ngwarung, oktha, opaline, redistrict, restaurant, scaffld, thesavannaHome } from "@/assets";

// ─── Site ─────────────────────────────────────────────────────────────────────

export const links = [
  { title: "Index", link: "/" },
  { title: "Profile", link: "/profile" },
];

export const social = [
  { title: "Instagram", link: "https://www.instagram.com/imamaffandi__/" },
  {
    title: "LinkedIn",
    link: "https://www.linkedin.com/in/imam-affandi-b2ba82290/",
  },
  { title: "Github", link: "https://github.com/imamaffandi" },
  {
    title: "imamaffandi715@gmail.com",
    link: "mailto:imamaffandi715@gmail.com",
  },
  { title: "+62 812-3067-7319", link: "https://wa.me/6281230677319" },
];

export const whatsapp = "https://wa.me/6281230677319";

// ─── About ────────────────────────────────────────────────────────────────────

const CAREER_START = new Date(2021, 0, 1);

const yearsSince = (date) => {
  const today = new Date();
  let years = today.getFullYear() - date.getFullYear();
  const monthDiff = today.getMonth() - date.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate()))
    years--;
  return years;
};

/*
 * Statements are lists of [text, accent?] runs. The About page splits them into words
 * so each word can brighten in reading order as the statement scrolls past.
 */
const statements = {
  intro: [
    [`I'm a Creative Developer with ${yearsSince(CAREER_START)}+ years of experience, building `],
    ["websites and web apps for businesses.", true],
  ],
  journey: [["A journey "], ["without a blueprint.", true]],
};

const profile = [
  { term: "Role", detail: "Creative Developer" },
  { term: "Location", detail: "Indonesia" },
  { term: "Stack", detail: "React, Next.js, TypeScript, GSAP, MongoDB" },
];

// From the Scaffld service list. Services only: packages and prices are shared on request.
const services = [
  { title: "Business websites", detail: "One-page and multi-page sites with WhatsApp, Google Maps, contact forms, and Indonesian and English versions." },
  { title: "Online shops & booking", detail: "Online shops and booking systems with online payment." },
  { title: "Redesigns", detail: "A new design and mobile fixes for your existing site, on the same domain." },
  { title: "Google Business & SEO", detail: "Google Business profile setup and search optimization." },
  { title: "Web apps & internal tools", detail: "Dashboards, internal systems, client portals, and SaaS, scoped first and then quoted." },
  { title: "Maintenance", detail: "Hosting renewal, backups, security updates, small edits, and a monthly visitor report." },
  { title: "Digital invitations", detail: "Invitations for weddings, aqiqah, birthdays, and company events, with RSVP, maps, and music." },
];

const process = [
  { title: "Brief", detail: "Tell me about your business and what the site needs to do. WhatsApp is the fastest way." },
  { title: "Free homepage mockup", detail: "See a first version of your homepage in 2–3 working days, with no obligation." },
  { title: "Build & revise", detail: "I build the full site and refine it with you over agreed rounds of revisions." },
  { title: "Launch", detail: "Your site goes live with SSL and a 30-day warranty." },
  { title: "Ongoing care", detail: "Optional monthly maintenance keeps it updated, backed up, and secure." },
];

// Short on purpose; the last chapter is what I do today
const journey = [
  {
    title: "Curiosity",
    text: "I've been curious about code since I was a kid, but the path there wasn't direct. After high school, college wasn't financially possible, so I started working.",
  },
  {
    title: "Making a living",
    text: "I worked as a waiter, a construction laborer, and a gardener while freelancing on the side, learning web development by doing, making mistakes, and starting over.",
  },
  {
    title: "Blackstudio",
    text: "I joined Blackstudio, a creative production company, building websites, internal systems, workflow tools, and interactive experiences with people from different creative backgrounds.",
  },
  {
    title: "Today",
    text: "Today I build websites and web apps for businesses through Scaffld, and keep exploring independent products, SaaS, and game development.",
  },
];

// Project shots picked at random to float around the hero
const heroShots = [
  { src: scaffld, alt: "Scaffld website" },
  { src: opaline, alt: "Opaline website" },
  { src: blackmotion, alt: "Blackmotion website" },
  { src: blackstudio, alt: "Blackstudio website" },
  { src: oktha, alt: "Oktha website" },
  { src: ngwarung, alt: "NGwarung website" },
  { src: restaurant, alt: "Restaurant website" },
  { src: redistrict, alt: "Reignite District website" },
  { src: thesavannaHome, alt: "The Savanna website" },
];

export const about = {
  statements,
  profile,
  services,
  process,
  journey,
  heroShots,
};
