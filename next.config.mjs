/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep old static-site links (e.g. /about.html, /sol-firewall-utm.html) working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/service-:slug.html", destination: "/services/:slug", permanent: true },
      { source: "/sol-:slug.html", destination: "/solutions/:slug", permanent: true },
      { source: "/insight-:slug.html", destination: "/our-work", permanent: true },
      { source: "/insights.html", destination: "/our-work", permanent: true },
      { source: "/:page(about|careers|contact|faqs|hospitality|services|team).html", destination: "/:page", permanent: true },
      // Insights section was replaced by Our work.
      { source: "/insights", destination: "/our-work", permanent: true },
      { source: "/insights/:slug*", destination: "/our-work", permanent: true },
    ];
  },
};

export default nextConfig;
