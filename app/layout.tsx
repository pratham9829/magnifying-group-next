import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileActionBar from "@/components/MobileActionBar";

export const metadata: Metadata = {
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
