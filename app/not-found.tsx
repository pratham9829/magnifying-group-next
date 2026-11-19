import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mg-px mg-pt mg-pb" style={{ padding: "clamp(72px, 9.68vw, 120px) 24px", textAlign: "center" }}>
      <h1 className="mg-h1" style={{ margin: "0 0 12px", fontSize: "48px", letterSpacing: "-0.02em" }}>Page not found</h1>
      <p style={{ margin: "0 0 28px", color: "#C5C8CD" }}>The page you are looking for has moved or no longer exists.</p>
      <Link href="/" className="mg-px" style={{ background: "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "14px 24px", borderRadius: "12px" }}>
        Back to home
      </Link>
    </section>
  );
}
