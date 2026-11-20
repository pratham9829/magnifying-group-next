/**
 * Public site URL used for the sitemap, robots.txt and structured data.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://www.magnifyinggroup.com) when the custom domain goes live.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://magnifying-group-next.vercel.app").replace(/\/+$/, "");

export const absUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SOCIAL_PROFILES = [
  "https://www.instagram.com/msplhub/",
  "https://www.facebook.com/profile.php?id=61591811339548",
  "https://www.linkedin.com/in/magnifying-solutions-pvt-ltd-40135b451/",
  "https://www.threads.com/@msplhub",
  "https://x.com/Magnifyingsolu",
  "https://www.youtube.com/@MagnifyingSolutions-p2l",
];

/** Service landing pages under /services. */
export const SERVICE_PATHS = [
  "it-infrastructure",
  "cybersecurity",
  "software-web",
  "managed-network-amc",
  "cctv",
  "cloud",
  "hospitality",
  "consulting",
  "electrical",
  "itad",
];
