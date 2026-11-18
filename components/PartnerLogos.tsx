import { partners } from "@/data/partners";

export default function PartnerLogos() {
  return (
    <section id="partners" aria-labelledby="partners-heading" style={{ padding: "0 24px 104px" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "36px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "720px" }}>
          <span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", background: "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Our partners
          </span>
          <h2 id="partners-heading" style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Brands we work with.
          </h2>
          <p style={{ margin: 0, color: "#C5C8CD", fontSize: "17px" }}>
            Genuine products and authorised support from the names our clients trust.
          </p>
        </div>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 150px), 1fr))", gap: "12px" }}>
          {partners.map((p) => (
            <li key={p.name} style={{ height: "88px", background: "#FFFFFF", borderRadius: "12px", padding: "16px 20px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {p.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.logo} alt={p.name} loading="lazy" style={{ display: "block", maxWidth: "100%", maxHeight: "44px", width: "auto", height: "auto", objectFit: "contain" }} />
              ) : (
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "20px", letterSpacing: "-0.01em", color: p.color ?? "#0B192C", textAlign: "center", lineHeight: 1.1 }}>
                  {p.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
