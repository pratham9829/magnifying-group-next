import fs from "node:fs";
import path from "node:path";
import type { SolutionCard } from "@/data/solutions";
import { Icon } from "@/components/icons";

/** True when a /public asset exists (server-side), so missing logos fall back gracefully instead of showing a broken image. */
export const hasAsset = (src: string) => fs.existsSync(path.join(process.cwd(), "public", decodeURIComponent(src)));

/** Existing logo files for a card (a card may list one or several). */
export const cardLogos = (card: SolutionCard) =>
  (Array.isArray(card.logo) ? card.logo : card.logo ? [card.logo] : []).filter(hasAsset);

const panel = { flex: "1 1 340px", minHeight: "260px", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px", boxSizing: "border-box" } as const;

/** Visual side of a solution card: brand logo(s), brand name, service icon, or (fallback) photo. */
export default function CardMedia({ card, alt }: { card: SolutionCard; alt: string }) {
  const logos = cardLogos(card);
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
          <Icon name={card.icon} size={72} />
        </span>
      </div>
    );
  }
  return <div role="img" aria-label={alt} style={{ ...panel, padding: 0, background: `#102238 url('${card.image}') center / cover no-repeat` }} />;
}
