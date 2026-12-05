// Google Analytics 4. Loads only when a Measurement ID is provided at build time
// (VITE_GA_ID, set from the GA_MEASUREMENT_ID repository variable in the Pages workflow)
// and never in dev, so local work doesn't pollute the reports.
// Page views on client-side navigation come from GA4's enhanced measurement
// ("Page changes based on browser history events", on by default).

const GA_ID = import.meta.env.VITE_GA_ID;
const enabled = Boolean(GA_ID) && import.meta.env.PROD;

export const track = (event, params = {}) => {
  if (!enabled || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
};

// One delegated listener covers every WhatsApp link and every element marked data-track,
// so components don't each need their own handlers.
const onClick = (event) => {
  const link = event.target.closest?.("a");
  if (!link) return;
  const page = window.location.pathname;
  if (/wa\.me|whatsapp/i.test(link.href)) {
    track("whatsapp_click", { page, link_location: link.dataset.trackLocation ?? "unknown" });
    return;
  }
  if (link.dataset.track === "visit_site") {
    track("visit_site_click", { page, project: link.dataset.project, link_url: link.href });
  }
};

export const initAnalytics = () => {
  if (!enabled || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);

  document.addEventListener("click", onClick, { capture: true });
};
