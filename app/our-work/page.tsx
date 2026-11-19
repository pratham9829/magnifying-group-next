import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import { clients, sectors, sectorBlurb, initialsOf, type Client } from "@/data/clients";

export const metadata: Metadata = {
  title: "Our Work — Magnifying Group",
  description:
    "Clients who trust Magnifying Group for electronics and IT infrastructure: DCM Shriram, NFC Rawatbhata, SBI, Government Medical College Bundi, Radhika Vilas, Country Inn and more.",
};

const H2 = { margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "clamp(28px, 3.2vw, 36px)", letterSpacing: "-0.02em" } as const;
const card = { background: "#102238", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px" } as const;
const eyebrow = { fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5CB0E9" } as const;

const delivered = [
  { title: "Computers & laptops", text: "Desktops, laptops, workstations and servers, supplied and configured." },
  { title: "Networking & Wi-Fi", text: "Structured cabling, switches, routers, firewalls and campus Wi-Fi." },
  { title: "CCTV & security", text: "Cameras, recorders, access control and remote monitoring." },
  { title: "TVs & displays", text: "Commercial TVs, LED displays and projectors for offices, classrooms and hotels." },
  { title: "Printers & peripherals", text: "Printers, scanners, UPS and accessories for every workstation." },
  { title: "Installation & AMC", text: "On-site installation, testing and annual maintenance support." },
];

function ClientLogo({ c, size = 96 }: { c: Client; size?: number }) {
  if (c.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={c.logo} alt={`${c.name} logo`} style={{ display: "block", maxHeight: `${size}px`, maxWidth: "80%", width: "auto", height: "auto", objectFit: "contain" }} />
    );
  }
  const ini = initialsOf(c);
  return (
    <span
      aria-hidden="true"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "18px",
        background: "linear-gradient(135deg, #3D72FC 0%, #5CB0E9 100%)",
        color: "#FFFFFF",
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700,
        fontSize: ini.length > 2 ? `${size * 0.3}px` : `${size * 0.38}px`,
        letterSpacing: "0.02em",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 24px rgba(61,114,252,0.35)",
      }}
    >
      {ini}
    </span>
  );
}

export default function Page() {
  return (
    <>
      <section style={{ background: "linear-gradient(100deg, rgba(11,25,44,0.97) 0%, rgba(11,25,44,0.9) 60%, rgba(11,25,44,0.8) 100%), #08111F", color: "#FFFFFF" }}>
        <div className="mg-px mg-pt mg-pb" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", display: "flex", flexDirection: "column", gap: "22px" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#9FB0C2", display: "flex", gap: "8px" }}>
            <Link href="/" style={{ color: "#C5C8CD" }}>Home</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: "#FFFFFF" }}>Our work</span>
          </nav>
          <h1 className="mg-h1" style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(40px, 5vw, 68px)", lineHeight: 1.02, letterSpacing: "-0.03em", maxWidth: "900px" }}>
            Trusted by industry, government and hospitality.
          </h1>
          <p className="mg-lead" style={{ margin: 0, fontSize: "19px", color: "#C5C8CD", maxWidth: "700px" }}>
            Leading companies, public-sector units, colleges, banks and hotels choose Magnifying Group for their electronics and IT infrastructure.
          </p>
          <dl style={{ margin: "8px 0 0", display: "flex", flexWrap: "wrap", gap: "16px 48px" }}>
            {[
              { k: `${clients.length}+`, v: "Featured clients" },
              { k: `${sectors.length}`, v: "Sectors served" },
              { k: "2013", v: "Delivering since" },
            ].map((s) => (
              <div key={s.v} style={{ display: "flex", flexDirection: "column-reverse", gap: "2px" }}>
                <dt style={{ color: "#9FB0C2", fontSize: "14px" }}>{s.v}</dt>
                <dd style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.4vw, 40px)" }}>{s.k}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="clients-heading" className="mg-px mg-pt" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px 0" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={eyebrow}>Our clients</span>
            <h2 id="clients-heading" className="mg-h2" style={H2}>Brands and institutions we&apos;ve equipped</h2>
          </div>
          <ul className="mg-snap" style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "20px" }}>
            {clients.map((c) => (
              <li key={c.name} style={{ ...card, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ height: "140px", background: c.logo ? (c.plate ?? "#FFFFFF") : "#0B192C", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", boxSizing: "border-box" }}>
                  <ClientLogo c={c} />
                </div>
                <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: "6px", flexGrow: 1 }}>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "19px", lineHeight: 1.25 }}>{c.name}</span>
                  {c.detail && <span style={{ color: "#C5C8CD", fontSize: "15px" }}>{c.detail}</span>}
                  <span style={{ marginTop: "auto", paddingTop: "10px", ...eyebrow, fontSize: "11px" }}>{c.sector}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="sectors-heading" className="mg-px mg-pt" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px 0" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={eyebrow}>Sectors</span>
            <h2 id="sectors-heading" className="mg-h2" style={H2}>Work across every sector</h2>
          </div>
          <div className="mg-snap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "20px" }}>
            {sectors.map((s) => (
              <div key={s} style={{ ...card, padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "21px" }}>{s}</span>
                <span style={{ color: "#C5C8CD", lineHeight: 1.6 }}>{sectorBlurb[s]}</span>
                <ul style={{ margin: 0, paddingLeft: "20px", color: "#E9EEF3", lineHeight: 1.7 }}>
                  {clients.filter((c) => c.sector === s).map((c) => (
                    <li key={c.name}>{c.name}{c.detail ? `, ${c.detail}` : ""}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="delivered-heading" className="mg-px mg-pt mg-pb" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px clamp(58px, 7.74vw, 96px)" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={eyebrow}>What we delivered</span>
            <h2 id="delivered-heading" className="mg-h2" style={H2}>Electronics and IT infrastructure, end to end</h2>
            <p style={{ margin: 0, color: "#C5C8CD", fontSize: "18px", maxWidth: "720px" }}>
              From a single bank branch to a full industrial site, we supply, install and support the technology our clients run on.
            </p>
          </div>
          <div className="mg-snap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "20px" }}>
            {delivered.map((d) => (
              <div key={d.title} style={{ ...card, padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "19px" }}>{d.title}</span>
                <span style={{ color: "#C5C8CD", lineHeight: 1.6 }}>{d.text}</span>
              </div>
            ))}
          </div>
          <Link href="/contact" style={{ alignSelf: "flex-start", marginTop: "8px", background: "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "14px 24px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
            Start your project with us
          </Link>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
