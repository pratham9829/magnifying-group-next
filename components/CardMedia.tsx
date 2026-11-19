import fs from "node:fs";
import path from "node:path";
import type { CardIcon, SolutionCard } from "@/data/solutions";

/** True when a /public asset exists (server-side), so missing logos fall back to the brand name instead of a broken image. */
const hasAsset = (src: string) => fs.existsSync(path.join(process.cwd(), "public", decodeURIComponent(src)));

const ICONS: Record<CardIcon, string[]> = {
  wrench: ["M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"],
  "shield-check": ["M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z", "M8.5 12l2.5 2.5 4.5-5"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 7v5l3 2"],
  hotel: ["M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16", "M2 21h20", "M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1", "M10 21v-3h4v3"],
  chart: ["M3 21h18", "M6 17v-5M11 17V8M16 17v-8M21 17V5"],
  phone: ["M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M11 18h2"],
  cloud: ["M7 18a5 5 0 0 1-.8-9.94A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18z"],
  refresh: ["M20 11a8 8 0 0 0-14.9-3.5L4 9", "M4 4v5h5", "M4 13a8 8 0 0 0 14.9 3.5L20 15", "M20 20v-5h-5"],
  globe: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M3 12h18", "M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"],
  search: ["M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z", "M21 21l-5-5"],
  shield: ["M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"],
  clipboard: ["M9 4h6v3H9z", "M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3", "M9 14l2 2 4-4"],
  code: ["M8 7l-5 5 5 5", "M16 7l5 5-5 5", "M14 4l-4 16"],
};

const panel = { flex: "1 1 340px", minHeight: "260px", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px", boxSizing: "border-box" } as const;

/** Visual side of a solution card: brand logo(s), brand name, service icon, or (fallback) photo. */
export default function CardMedia({ card, alt }: { card: SolutionCard; alt: string }) {
  const logos = (Array.isArray(card.logo) ? card.logo : card.logo ? [card.logo] : []).filter(hasAsset);
  const wordmark = card.wordmark ?? (card.logo && logos.length === 0 ? card.name : undefined);
  if (logos.length > 0) {
    return (
      <div style={{ ...panel, background: "#FFFFFF", gap: "32px", flexWrap: "wrap" }}>
        {logos.map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={`${card.name} logo`} loading="lazy"
            style={{ display: "block", width: "auto", height: "auto", maxWidth: logos.length > 1 ? "min(42%, 200px)" : "min(78%, 300px)", maxHeight: logos.length > 1 ? "90px" : "120px", objectFit: "contain" }} />
        ))}
      </div>
    );
  }
  if (wordmark) {
    return (
      <div style={{ ...panel, background: "#FFFFFF" }}>
        <span style={{ color: "#0B192C", fontWeight: 700, fontSize: "clamp(30px, 3.4vw, 44px)", letterSpacing: "-0.02em", textAlign: "center", lineHeight: 1.1 }}>{wordmark}</span>
      </div>
    );
  }
  if (card.icon) {
    return (
      <div aria-hidden="true" style={{ ...panel, background: "radial-gradient(circle at 30% 20%, #1B3A5C 0%, #0B192C 70%)" }}>
        <span style={{ width: "140px", height: "140px", borderRadius: "36px", background: "linear-gradient(135deg, #3D72FC 0%, #5CB0E9 100%)", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 50px rgba(61,114,252,0.35)" }}>
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {ICONS[card.icon].map((d) => <path key={d} d={d} />)}
          </svg>
        </span>
      </div>
    );
  }
  return <div role="img" aria-label={alt} style={{ ...panel, padding: 0, background: `#102238 url('${card.image}') center / cover no-repeat` }} />;
}
