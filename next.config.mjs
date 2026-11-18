/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep old static-site links (e.g. /about.html, /sol-firewall-utm.html) working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/service-:slug.html", destination: "/services/:slug", permanent: true },
      { source: "/sol-:slug.html", destination: "/solutions/:slug", permanent: true },
      { source: "/insight-:slug.html", destination: "/insights/:slug", permanent: true },
      { source: "/:page(about|careers|contact|faqs|hospitality|insights|services|team|image-credits).html", destination: "/:page", permanent: true },
    ];
  },
};

export default nextConfig;
