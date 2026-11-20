import Link from "next/link";
import { getSolution, solutionIcon } from "@/data/solutions";
import { Icon } from "@/components/icons";
import { cardLogos } from "@/components/CardMedia";

const GRAD_BLUE = "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)";

/** Visual side of a feature block: subject icon plus the brand logos offered for that solution. */
function FeatureMedia({ slug }: { slug: string }) {
  const s = getSolution(slug)!;
  const logos = Array.from(new Set(s.cards.flatMap((c) => cardLogos(c).slice(0, 1)))).slice(0, 3);
  return (
    <div
      aria-hidden="true"
      className="mg-feature-media"
      style={{
        flex: "1 1 260px",
        minHeight: "240px",
        background: "radial-gradient(circle at 25% 20%, rgba(92,176,233,0.3) 0%, rgba(92,176,233,0) 60%), linear-gradient(135deg, #13243B 0%, #0B192C 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "22px",
        padding: "28px",
        boxSizing: "border-box",
      }}
    >
      <span style={{ width: "96px", height: "96px", borderRadius: "26px", background: "linear-gradient(135deg, #3D72FC 0%, #5CB0E9 100%)", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px rgba(61,114,252,0.35)" }}>
        <Icon name={solutionIcon[slug] ?? "shield"} size={50} />
      </span>
      {logos.length > 0 && (
        <span style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {logos.map((src) => (
            <span key={src} style={{ height: "38px", minWidth: "68px", background: "#FFFFFF", borderRadius: "8px", padding: "6px 10px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" style={{ display: "block", maxHeight: "24px", maxWidth: "80px", width: "auto", height: "auto", objectFit: "contain" }} />
            </span>
          ))}
        </span>
      )}
    </div>
  );
}

/**
 * Service-page solution list, one block per solution: media on one side, title + summary +
 * bullet points (the brands/options offered, with what each is for) on the other. Sides alternate.
 */
export default function SolutionFeatures({ slugs }: { slugs: string[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {slugs.map((slug, i) => {
        const s = getSolution(slug);
        if (!s) return null;
        return (
          <article
            key={slug}
            className="mg-feature"
            style={{ display: "flex", flexWrap: "wrap", flexDirection: i % 2 ? "row-reverse" : "row", background: "#102238", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "18px", overflow: "hidden" }}
          >
            <FeatureMedia slug={slug} />
            <div style={{ flex: "999 1 340px", minWidth: 0, padding: "clamp(22px, 2.6vw, 32px)", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h3 className="mg-h3" style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "26px", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
                {s.title}
              </h3>
              <p style={{ margin: 0, color: "#C5C8CD", fontSize: "16px" }}>{s.subtitle}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                {s.cards.map((c) => (
                  <li key={c.name} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "15px" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: "3px" }}>
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                    <span>
                      <strong style={{ fontWeight: 600, color: "#FFFFFF" }}>{c.name}</strong>
                      <span style={{ color: "#C5C8CD" }}> — {c.tagline}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mg-btn-row" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
                <Link href={`/solutions/${slug}`} style={{ background: GRAD_BLUE, color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "11px 20px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
                  View details
                </Link>
                <Link href="/contact" style={{ border: "1px solid #3C5A78", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "11px 20px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
                  Enquire now
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
