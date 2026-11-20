import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileActionBar from "@/components/MobileActionBar";
import JsonLd from "@/components/JsonLd";
import { absUrl, ORG_ID, SITE_URL, SOCIAL_PROFILES, WEBSITE_ID } from "@/lib/site";

const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Magnifying Group",
      legalName: "Magnifying Solutions Private Limited",
      url: SITE_URL,
      logo: absUrl("/images/site/logo.png"),
      description:
        "IT infrastructure, cybersecurity, CCTV, cloud, software and hospitality technology solutions from Kota, Rajasthan, since 2013.",
      foundingDate: "2013",
      founder: { "@type": "Person", name: "Gaurav Jain", jobTitle: "Founder & Director" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "349, Shopping Centre, Near Jain Mandir",
        addressLocality: "Kota",
        addressRegion: "Rajasthan",
        postalCode: "324007",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9252252525",
        email: "info@magnifyinggroup.com",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Magnifying Group",
      publisher: { "@id": ORG_ID },
      inLanguage: "en-IN",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Magnifying Group — IT, Security & Hospitality Technology",
  description:
    "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <JsonLd data={orgSchema} />
        <div
          id="mg-root"
          style={{
            width: "100%",
            background: "#0B192C",
            color: "#FFFFFF",
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: "16px",
            lineHeight: 1.55,
          }}
        >
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
        <MobileActionBar />
      </body>
    </html>
  );
}
