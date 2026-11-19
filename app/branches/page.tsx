import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Our Branches — Magnifying Group",
  description: "Magnifying Group offices in Kota, Rajasthan — head office, Godrej Inspired Hub branch, factory and Magnifying Solutions Pvt. Ltd.",
};

type Branch = {
  type: string;
  name: string;
  address: string[];
  phones: string[];
  email?: string;
  logo: { src: string; alt: string; plate: "dark" | "light" };
};

const branches: Branch[] = [
  {
    type: "Head office",
    name: "Magnifying Tower",
    address: ["64, New Grain Mandi,", "Kota (Raj.) 324007"],
    phones: ["9252252525"],
    logo: { src: "/images/site/logo.png", alt: "Magnifying Group", plate: "dark" },
  },
  {
    type: "Branch office",
    name: "Godrej Inspired Hub",
    address: ["36-B, Mahaveer Nagar-II,", "Kota (Raj.) 324005"],
    phones: ["7374006428"],
    logo: { src: "/images/partners/godrej.png", alt: "Godrej", plate: "light" },
  },
  {
    type: "Factory",
    name: "Indraprastha Industrial Area",
    address: ["H1-514 (E), Indraprastha Industrial Area,", "Road No. 7, Kota (Raj.) 324007"],
    phones: ["8387000010"],
    logo: { src: "/images/site/logo.png", alt: "Magnifying Group", plate: "dark" },
  },
  {
    type: "Office",
    name: "Magnifying Solutions Pvt. Ltd.",
    address: ["349, Shopping Center, Near Jain Mandir,", "Kota (Raj.) 324007"],
    phones: ["8387000010", "9252252525"],
    email: "info@magnifyinggroup.com",
    logo: { src: "/images/site/logo.png", alt: "Magnifying Group", plate: "dark" },
  },
];

const formatPhone = (p: string) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;
const mapsUrl = (b: Branch) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name}, ${b.address.join(" ")}`)}`;

const label = { fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#9FB0C2" } as const;

export default function Page() {
  return (
    <>
      <section style={{ background: "linear-gradient(100deg, rgba(11,25,44,0.97) 0%, rgba(11,25,44,0.9) 60%, rgba(11,25,44,0.8) 100%), #08111F", color: "#FFFFFF" }}>
        <div className="mg-px mg-pt mg-pb" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", display: "flex", flexDirection: "column", gap: "22px" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#9FB0C2", display: "flex", gap: "8px" }}>
            <Link href="/" style={{ color: "#C5C8CD" }}>Home</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: "#FFFFFF" }}>Our branches</span>
          </nav>
          <h1 className="mg-h1" style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(40px, 5vw, 68px)", lineHeight: 1.02, letterSpacing: "-0.03em", maxWidth: "900px" }}>
            Our branches across Kota.
          </h1>
          <p className="mg-lead" style={{ margin: 0, fontSize: "19px", color: "#C5C8CD", maxWidth: "680px" }}>
            Visit our head office, the Godrej Inspired Hub showroom or our factory. One team, close to you.
          </p>
        </div>
      </section>

      <section aria-label="Branch locations" className="mg-px mg-pb" style={{ padding: "0 24px clamp(62px, 8.39vw, 104px)" }}>
        <div className="mg-snap" style={{ maxWidth: "1240px", margin: "-44px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "20px" }}>
          {branches.map((b) => (
            <article key={b.type + b.name} style={{ background: "#102238", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ height: "120px", background: b.logo.plate === "light" ? "#FFFFFF" : "#08111F", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", boxSizing: "border-box" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.logo.src} alt={b.logo.alt} style={{ display: "block", maxHeight: b.logo.plate === "light" ? "72px" : "48px", maxWidth: "80%", width: "auto", height: "auto", objectFit: "contain" }} />
              </div>
              <div style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "18px", flexGrow: 1 }}>
                <header style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ alignSelf: "flex-start", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5CB0E9", background: "rgba(92,176,233,0.12)", borderRadius: "999px", padding: "4px 12px" }}>
                    {b.type}
                  </span>
                  <h2 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.01em" }}>
                    {b.name}
                  </h2>
                </header>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={label}>Address</span>
                  <address style={{ fontStyle: "normal", color: "#E9EEF3" }}>
                    {b.address.map((line, i) => (
                      <span key={i} style={{ display: "block" }}>{line}</span>
                    ))}
                  </address>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={label}>Phone</span>
                  {b.phones.map((p) => (
                    <a key={p} href={`tel:+91${p}`} style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "18px", color: "#FFFFFF", textDecoration: "none", minHeight: "36px", display: "inline-flex", alignItems: "center" }}>
                      {formatPhone(p)}
                    </a>
                  ))}
                </div>
                {b.email && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={label}>Email</span>
                    <a href={`mailto:${b.email}`} style={{ color: "#FFFFFF", fontWeight: 600 }}>{b.email}</a>
                  </div>
                )}
                <a href={mapsUrl(b)} target="_blank" rel="noopener" style={{ marginTop: "auto", alignSelf: "flex-start", background: "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, fontSize: "14px", padding: "11px 18px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
                  Get directions →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
