import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactCta from "@/components/ContactCta";
import CardMedia from "@/components/CardMedia";
import { getSolution, solutions } from "@/data/solutions";
import JsonLd from "@/components/JsonLd";
import { absUrl, ORG_ID } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

const HERO_OVERLAY = "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%)";
const GRAD_BLUE = "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? { title: s.metaTitle, description: s.metaDescription } : {};
}

export default async function SolutionPage({ params }: Params) {
  const s = getSolution((await params).slug);
  if (!s) notFound();

  const url = absUrl(`/solutions/${s.slug}`);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.title,
        description: s.metaDescription,
        url,
        image: absUrl(s.heroImage),
        serviceType: s.parent.name,
        provider: { "@id": ORG_ID },
        areaServed: [{ "@type": "City", name: "Kota" }, { "@type": "State", name: "Rajasthan" }, { "@type": "Country", name: "India" }],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s.title,
          itemListElement: s.cards.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.name, description: c.tagline } })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
          { "@type": "ListItem", position: 2, name: s.parent.name, item: absUrl(s.parent.href) },
          { "@type": "ListItem", position: 3, name: s.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <section style={{ background: `${HERO_OVERLAY}, url('${s.heroImage}') center / cover no-repeat, #08111F`, color: "#FFFFFF" }}>
        <div className="mg-px mg-pt mg-pb" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(35px, 5.16vw, 64px) 24px clamp(40px, 5.81vw, 72px)", display: "flex", flexDirection: "column", gap: "18px" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#9FB0C2", display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <Link href="/" style={{ color: "#C5C8CD" }}>Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" style={{ color: "#C5C8CD" }}>Services</Link>
            <span aria-hidden="true">/</span>
            <Link href={s.parent.href} style={{ color: "#C5C8CD" }}>{s.parent.name}</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: "#FFFFFF" }}>{s.title}</span>
          </nav>
          <h1 className="mg-h1" style={{ margin: 0, fontWeight: 700, fontSize: "clamp(38px, 4.6vw, 64px)", lineHeight: 1.04, letterSpacing: "-0.03em" }}>{s.title}</h1>
          <p className="mg-lead" style={{ margin: 0, fontSize: "19px", color: "#C5C8CD", maxWidth: "680px" }}>{s.subtitle}</p>
        </div>
      </section>

      <section style={{ background: "#102238", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="mg-px" style={{ maxWidth: "1240px", margin: "0 auto", padding: "14px 24px", display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
          <span style={{ fontSize: "13px", fontWeight: 600, color: "#C5C8CD", marginRight: "6px" }}>More in {s.parent.name}:</span>
          {s.siblings.map((c) => {
            const current = c.href === `/solutions/${s.slug}`;
            return (
              <Link key={c.href} href={c.href} aria-current={current ? "page" : undefined}
                style={{ textDecoration: "none", padding: "8px 14px", borderRadius: "999px", fontSize: "14px", minHeight: "40px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", color: "#FFFFFF", background: current ? "#08111F" : "#0B192C", fontWeight: current ? 600 : undefined }}>
                {c.name}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mg-px mg-pt mg-pb" style={{ padding: "clamp(53px, 7.1vw, 88px) 24px clamp(22px, 3.23vw, 40px)" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "24px 64px", alignItems: "flex-end" }}>
          <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", background: GRAD_BLUE, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.eyebrow}</span>
            <h2 className="mg-h2" style={{ margin: 0, fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>{s.heading}</h2>
          </div>
          <p style={{ flex: "1 1 380px", margin: 0, color: "#C5C8CD", fontSize: "17px" }}>{s.lead}</p>
        </div>
      </section>

      <section className="mg-px mg-pb" style={{ padding: "0 24px clamp(62px, 8.39vw, 104px)" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          {s.cards.map((card, i) => (
            <div key={card.name} style={{ display: "flex", flexWrap: "wrap", background: "#102238", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px", overflow: "hidden", flexDirection: i % 2 ? "row-reverse" : "row" }}>
              <CardMedia card={card} alt={`${card.name} — ${s.title}`} />
              <div style={{ flex: "999 1 480px", minWidth: 0, padding: "clamp(22px, 3.23vw, 40px)", display: "flex", flexDirection: "column", gap: "14px", justifyContent: "center" }}>
                <span style={{ fontWeight: 700, color: "#5CB0E9", fontSize: "15px" }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontWeight: 700, fontSize: "34px", letterSpacing: "-0.02em", lineHeight: 1.05 }}>{card.name}</span>
                <span style={{ fontWeight: 500, fontSize: "20px", color: "#C5C8CD" }}>{card.tagline}</span>
                <p style={{ margin: 0, color: "#C5C8CD" }}>{card.description}</p>
                <Link href="/contact" style={{ alignSelf: "flex-start", background: GRAD_BLUE, color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "12px 22px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", marginTop: "6px" }}>
                  Enquire now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mg-px mg-pt mg-pb" style={{ background: "#08111F", color: "#FFFFFF", padding: "clamp(53px, 7.1vw, 88px) 24px" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
          <h2 className="mg-h2" style={{ margin: 0, fontSize: "32px", letterSpacing: "-0.02em" }}>Related solutions</h2>
          <div className="mg-snap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "16px" }}>
            {s.related.map((r) => (
              <Link key={r.href} href={r.href} className="mg-card" style={{ background: "#102238", border: "1px solid #1F3650", borderRadius: "14px", padding: "24px", textDecoration: "none", color: "#FFFFFF", display: "flex", flexDirection: "column", gap: "10px", minHeight: "130px", boxSizing: "border-box" }}>
                <span style={{ fontWeight: 600, fontSize: "20px" }}>{r.name}</span>
                <span style={{ marginTop: "auto", fontWeight: 600, fontSize: "14px", color: "#5CB0E9" }}>Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
