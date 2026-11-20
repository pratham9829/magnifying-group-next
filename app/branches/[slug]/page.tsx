import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactCta from "@/components/ContactCta";
import { branches, getBranch, formatPhone, directionsUrl, mapEmbedUrl } from "@/data/branches";
import JsonLd from "@/components/JsonLd";
import { absUrl, ORG_ID } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

const label = { fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#9FB0C2" } as const;
const P = { margin: 0, color: "#C5C8CD", fontSize: "18px", lineHeight: 1.7 } as const;
const H2 = { margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "clamp(26px, 3vw, 32px)", letterSpacing: "-0.02em" } as const;
const card = { background: "#102238", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px" } as const;
const primaryBtn = { background: "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, fontSize: "15px", padding: "13px 22px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" } as const;
const ghostBtn = { ...primaryBtn, background: "transparent", border: "1px solid rgba(255,255,255,0.35)" } as const;
const chip = { fontSize: "14px", fontWeight: 600, color: "#FFFFFF", background: "rgba(92,176,233,0.12)", border: "1px solid rgba(92,176,233,0.35)", borderRadius: "999px", padding: "6px 14px" } as const;
const smallChip = { ...chip, fontSize: "12px", padding: "3px 10px", color: "#5CB0E9" } as const;

export function generateStaticParams() {
  return branches.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const b = getBranch((await params).slug);
  if (!b) return {};
  return {
    title: `${b.name} — ${b.type} | Magnifying Group`,
    description: `${b.tagline} ${b.address.join(" ")}`,
    openGraph: b.cover ? { images: [b.cover.src] } : undefined,
  };
}

export default async function BranchPage({ params }: Params) {
  const b = getBranch((await params).slug);
  if (!b) notFound();
  const others = branches.filter((x) => x !== b);

  const url = absUrl(`/branches/${b.slug}`);
  const fullAddress = b.address.join(" ").replace(/\s+/g, " ").trim();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": b.type === "Warehouse" ? "LocalBusiness" : "ElectronicsStore",
        "@id": `${url}#business`,
        name: b.slug === "magnifying-solutions" ? "Magnifying Solutions Private Limited" : `${b.name} — Magnifying Group`,
        description: b.summary,
        url,
        image: absUrl(b.cover?.src ?? b.logo.src),
        telephone: b.phones.map((p) => `+91-${p}`),
        ...(b.email ? { email: b.email } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: fullAddress.replace(/,?\s*Kota \(Raj\.\)\s*\d{6}$/, ""),
          addressLocality: "Kota",
          addressRegion: "Rajasthan",
          postalCode: fullAddress.match(/\d{6}/)?.[0],
          addressCountry: "IN",
        },
        ...(b.coords ? { geo: { "@type": "GeoCoordinates", latitude: b.coords.lat, longitude: b.coords.lng } } : {}),
        hasMap: directionsUrl(b),
        ...(b.brands?.length ? { brand: b.brands.map((name) => ({ "@type": "Brand", name })) } : {}),
        parentOrganization: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
          { "@type": "ListItem", position: 2, name: "Branches", item: absUrl("/branches") },
          { "@type": "ListItem", position: 3, name: b.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <section style={{ background: "linear-gradient(100deg, rgba(11,25,44,0.97) 0%, rgba(11,25,44,0.9) 60%, rgba(11,25,44,0.8) 100%), #08111F", color: "#FFFFFF" }}>
        <div className="mg-px mg-pt mg-pb" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px" }}>
        <div style={{ flex: "1 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: "20px" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#9FB0C2", display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <Link href="/" style={{ color: "#C5C8CD" }}>Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/branches" style={{ color: "#C5C8CD" }}>Our branches</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: "#FFFFFF" }}>{b.name}</span>
          </nav>
          <span style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5CB0E9", background: "rgba(8,17,31,0.6)", border: "1px solid #2D4A66", borderRadius: "999px", padding: "6px 14px" }}>
            {b.type}
          </span>
          <h1 className="mg-h1" style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(38px, 5vw, 64px)", lineHeight: 1.04, letterSpacing: "-0.03em", maxWidth: "820px" }}>
            {b.name}
          </h1>
          <p className="mg-lead" style={{ margin: 0, fontSize: "19px", color: "#C5C8CD", maxWidth: "640px" }}>{b.tagline}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a href={`tel:+91${b.phones[0]}`} style={primaryBtn}>Call {formatPhone(b.phones[0])}</a>
            <a href={directionsUrl(b)} target="_blank" rel="noopener" style={ghostBtn}>Get directions →</a>
          </div>
        </div>
        {b.cover && (
          <div style={{ flex: "1 1 420px", minWidth: 0, borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>
            {/* Shown near its natural shape so building signage isn't cropped; tall photos are capped and anchored via `position`. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={b.cover.src}
              alt={b.cover.alt}
              fetchPriority="high"
              style={{ display: "block", width: "100%", height: "auto", maxHeight: "min(520px, 70vh)", objectFit: "cover", objectPosition: b.cover.position ?? "center" }}
            />
          </div>
        )}
        </div>
      </section>

      <section className="mg-px mg-pt" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px 0" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: "18px" }}>
            <h2 className="mg-h2" style={H2}>About this {b.type.toLowerCase()}</h2>
            {b.about.map((t, i) => <p key={i} style={P}>{t}</p>)}

            {b.brands && b.brands.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
                <span style={label}>Brands available here</span>
                <ul aria-label="Brands" style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {b.brands.map((brand) => <li key={brand} style={chip}>{brand}</li>)}
                </ul>
              </div>
            )}

            <h2 className="mg-h2" style={{ ...H2, marginTop: "24px" }}>Visit us for</h2>
            <ul style={{ margin: 0, paddingLeft: "22px" }}>
              {b.visitFor.map((v) => <li key={v} style={{ color: "#C5C8CD", fontSize: "18px", lineHeight: 1.7, marginBottom: "6px" }}>{v}</li>)}
            </ul>
          </div>

          <aside aria-label="Contact details" style={{ ...card, flex: "1 1 320px", minWidth: 0, padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={label}>Address</span>
              <address style={{ fontStyle: "normal", color: "#E9EEF3", lineHeight: 1.6 }}>
                {b.address.map((line, i) => <span key={i} style={{ display: "block" }}>{line}</span>)}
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
                <a href={`mailto:${b.email}`} style={{ color: "#FFFFFF", fontWeight: 600, overflowWrap: "anywhere" }}>{b.email}</a>
              </div>
            )}
            <a href={directionsUrl(b)} target="_blank" rel="noopener" style={{ ...primaryBtn, alignSelf: "flex-start" }}>Get directions →</a>
          </aside>
        </div>
      </section>

      <section className="mg-px mg-pt" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px 0" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 className="mg-h2" style={H2}>{b.categoriesTitle}</h2>
          <div className="mg-snap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "20px" }}>
            {b.categories.map((c) => (
              <div key={c.title} style={{ ...card, padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "20px" }}>{c.title}</span>
                <span style={{ color: "#C5C8CD", lineHeight: 1.6 }}>{c.text}</span>
                <ul style={{ margin: 0, paddingLeft: "20px", color: "#E9EEF3", lineHeight: 1.7 }}>
                  {c.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                {c.brands && c.brands.length > 0 && (
                  <ul aria-label={`${c.title} brands`} style={{ margin: "auto 0 0", padding: "6px 0 0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {c.brands.map((brand) => <li key={brand} style={smallChip}>{brand}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mg-px mg-pt" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px 0" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 className="mg-h2" style={H2}>{b.type === "Warehouse" ? "Why it matters" : "Services at this branch"}</h2>
          <div className="mg-snap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "20px" }}>
            {b.highlights.map((h) => (
              <div key={h.title} style={{ ...card, padding: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "20px" }}>{h.title}</span>
                <span style={{ color: "#C5C8CD", lineHeight: 1.6 }}>{h.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label={`Map of ${b.name}`} className="mg-px mg-pt" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px 0" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", ...card, overflow: "hidden" }}>
          <iframe
            title={`Map showing ${b.name}`}
            src={mapEmbedUrl(b)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ display: "block", width: "100%", height: "clamp(280px, 40vw, 420px)", border: 0 }}
          />
        </div>
      </section>

      <section className="mg-px mg-pt mg-pb" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px clamp(58px, 7.74vw, 96px)" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 className="mg-h2" style={H2}>Our other branches</h2>
          <div className="mg-snap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "20px" }}>
            {others.map((o) => (
              <Link key={o.slug} href={`/branches/${o.slug}`} style={{ ...card, borderRadius: "16px", textDecoration: "none", color: "#FFFFFF", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                {o.cover ? (
                  <div role="img" aria-label={o.cover.alt} style={{ aspectRatio: "16 / 9", background: `#13243B url('${o.cover.src}') ${o.cover.position ?? "center"} / cover no-repeat` }} />
                ) : (
                  <div style={{ aspectRatio: "16 / 9", background: o.logo.plate === "light" ? "#FFFFFF" : "#08111F", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.logo.src} alt={o.logo.alt} style={{ maxHeight: "48px", maxWidth: "70%", width: "auto", height: "auto", objectFit: "contain" }} />
                  </div>
                )}
                <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5CB0E9" }}>{o.type}</span>
                  <span style={{ fontWeight: 600, fontSize: "19px" }}>{o.name}</span>
                  <span style={{ fontWeight: 600, fontSize: "14px" }}>View branch →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
