import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactCta from "@/components/ContactCta";
import { articles, getArticle, type Block } from "@/data/insights";

type Params = { params: Promise<{ slug: string }> };

const H2 = { margin: "40px 0 0", fontSize: "28px", lineHeight: 1.2, letterSpacing: "-0.02em" } as const;
const P = { margin: 0, color: "#C5C8CD", fontSize: "18px", lineHeight: 1.7 } as const;
const LI = { color: "#C5C8CD", fontSize: "18px", lineHeight: 1.7, marginBottom: "8px" } as const;
const TIP = { margin: "8px 0 0", background: "#102238", borderLeft: "4px solid #5CB0E9", borderRadius: "10px", padding: "20px 24px", color: "#FFFFFF", fontSize: "17px", lineHeight: 1.6 } as const;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: `${a.title} — Magnifying Group`, description: a.summary } : {};
}

/** Article copy is authored in-house and may contain simple inline tags like <strong> and <em>. */
const html = (s: string) => ({ __html: s });

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i} style={H2} dangerouslySetInnerHTML={html(b.text)} />;
    case "p":
      return <p key={i} style={P} dangerouslySetInnerHTML={html(b.text)} />;
    case "tip":
      return <div key={i} style={TIP}><strong>Our tip:</strong> <span dangerouslySetInnerHTML={html(b.text)} /></div>;
    case "ul":
      return (
        <ul key={i} style={{ margin: 0, paddingLeft: "22px" }}>
          {b.items.map((item, j) => <li key={j} style={LI} dangerouslySetInnerHTML={html(item)} />)}
        </ul>
      );
  }
}

export default async function ArticlePage({ params }: Params) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const idx = articles.indexOf(a);
  const others = articles.filter((x) => x !== a);
  const related = [0, 1, 2].map((k) => others[(idx + k) % others.length]);

  return (
    <>
      <section style={{ background: `linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.86) 55%, rgba(11,25,44,0.6) 100%), url('${a.image}') center / cover no-repeat, #08111F`, color: "#FFFFFF" }}>
        <div className="mg-px mg-pt mg-pb" style={{ maxWidth: "900px", margin: "0 auto", padding: "clamp(40px, 5.81vw, 72px) 24px clamp(44px, 6.45vw, 80px)", display: "flex", flexDirection: "column", gap: "20px" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#9FB0C2", display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <Link href="/" style={{ color: "#C5C8CD" }}>Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/insights" style={{ color: "#C5C8CD" }}>Insights</Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: "#FFFFFF" }}>{a.category}</span>
          </nav>
          <span style={{ alignSelf: "flex-start", border: "1px solid #2D4A66", color: "#5CB0E9", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "8px 14px", borderRadius: "999px" }}>
            {a.category} · {a.minutes} min read
          </span>
          <h1 className="mg-h1" style={{ margin: 0, fontWeight: 700, fontSize: "clamp(34px, 4.6vw, 56px)", lineHeight: 1.06, letterSpacing: "-0.03em" }}>{a.title}</h1>
          <p className="mg-lead" style={{ margin: 0, fontSize: "19px", color: "#C5C8CD", maxWidth: "720px" }}>{a.summary}</p>
          <span style={{ fontSize: "14px", color: "#9FB0C2" }}>By the Magnifying Group team</span>
        </div>
      </section>

      <article className="mg-px mg-pt" style={{ padding: "clamp(40px, 5.81vw, 72px) 24px 32px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px" }}>
          {a.body.map(renderBlock)}
          <div className="mg-card" style={{ marginTop: "40px", background: "#08111F", color: "#FFFFFF", borderRadius: "16px", padding: "32px", display: "flex", flexWrap: "wrap", gap: "16px 24px", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 600, fontSize: "22px", maxWidth: "440px" }}>Need help with this at your property or office?</span>
            <Link href="/contact" className="mg-px" style={{ background: "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "14px 24px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
              Talk to our team
            </Link>
          </div>
          <Link href="/insights" style={{ marginTop: "8px", fontWeight: 600, color: "#FFFFFF" }}>← Back to all insights</Link>
        </div>
      </article>

      <section className="mg-px mg-pt mg-pb" style={{ padding: "clamp(31px, 4.52vw, 56px) 24px clamp(58px, 7.74vw, 96px)" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 className="mg-h2" style={{ margin: 0, fontSize: "30px", letterSpacing: "-0.02em" }}>More insights</h2>
          <div className="mg-snap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "20px" }}>
            {related.map((r) => (
              <Link key={r.slug} href={`/insights/${r.slug}`} style={{ textDecoration: "none", color: "#FFFFFF", background: "#102238", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div role="img" aria-label={r.title} style={{ aspectRatio: "16 / 9", background: `#13243B url('${r.image}') center / cover no-repeat` }} />
                <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5CB0E9" }}>{r.category}</span>
                  <span className="mg-lead" style={{ fontWeight: 600, fontSize: "19px", lineHeight: 1.25 }}>{r.title}</span>
                  <span style={{ fontWeight: 600, fontSize: "14px" }}>Read more →</span>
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
