import { getSolution, solutionIcon } from "@/data/solutions";
import { Icon } from "@/components/icons";
import { cardLogos } from "@/components/CardMedia";

/**
 * Cover for a solution tile on a service page: the subject icon plus the logos of
 * the brands offered for that solution (taken from the solution's own cards).
 */
export default function SolutionCover({ slug, height = 130 }: { slug: string; height?: number }) {
  const s = getSolution(slug);
  const icon = solutionIcon[slug] ?? "shield";
  const logos = s ? Array.from(new Set(s.cards.flatMap((c) => cardLogos(c).slice(0, 1)))).slice(0, 3) : [];
  const serviceIcons = logos.length === 0 && s ? s.cards.flatMap((c) => (c.icon ? [c.icon] : [])).slice(0, 3) : [];

  return (
    <div
      aria-hidden="true"
      style={{
        height: `${height}px`,
        background: "radial-gradient(circle at 18% 25%, rgba(92,176,233,0.28) 0%, rgba(92,176,233,0) 55%), linear-gradient(135deg, #13243B 0%, #0B192C 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "0 20px",
        boxSizing: "border-box",
      }}
    >
      <span style={{ flex: "0 0 auto", width: "60px", height: "60px", borderRadius: "16px", background: "linear-gradient(135deg, #3D72FC 0%, #5CB0E9 100%)", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 26px rgba(61,114,252,0.35)" }}>
        <Icon name={icon} size={32} />
      </span>
      {logos.length > 0 && (
        <span style={{ flex: "1 1 auto", minWidth: 0, display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "flex-end" }}>
          {logos.map((src) => (
            <span key={src} style={{ height: "36px", minWidth: "64px", maxWidth: "96px", flex: "0 1 auto", background: "#FFFFFF", borderRadius: "8px", padding: "6px 10px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" style={{ display: "block", maxHeight: "22px", maxWidth: "76px", width: "auto", height: "auto", objectFit: "contain" }} />
            </span>
          ))}
        </span>
      )}
      {serviceIcons.length > 0 && (
        <span style={{ flex: "1 1 auto", display: "flex", gap: "8px", justifyContent: "flex-end" }}>
          {serviceIcons.map((name) => (
            <span key={name} style={{ width: "40px", height: "40px", borderRadius: "10px", border: "1px solid rgba(92,176,233,0.45)", background: "rgba(92,176,233,0.1)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name={name} size={20} stroke="#5CB0E9" strokeWidth={1.8} />
            </span>
          ))}
        </span>
      )}
    </div>
  );
}
