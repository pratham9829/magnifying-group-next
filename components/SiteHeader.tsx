"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { companyLinks, insightsLinks, services } from "@/data/navigation";

type Menu = "company" | "services" | "insights" | null;
type Section = "company" | "services" | "hospitality" | "insights" | "faqs" | "contact" | null;

const BLUE = "#5CB0E9";
const GRAD_PRIMARY = "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)";

const navItem: CSSProperties = {
  background: "transparent",
  border: 0,
  cursor: "pointer",
  font: "inherit",
  textDecoration: "none",
  padding: "10px 0",
  minHeight: "44px",
  boxSizing: "border-box",
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
};
const panelBox: CSSProperties = {
  position: "absolute",
  top: "8px",
  width: "280px",
  background: "#102238",
  color: "#FFFFFF",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "14px",
  boxShadow: "0 24px 60px rgba(7,19,31,0.25)",
  padding: "10px",
  display: "flex",
  flexDirection: "column",
};
const panelLink: CSSProperties = {
  textDecoration: "none",
  color: "#FFFFFF",
  padding: "12px 14px",
  borderRadius: "12px",
  fontSize: "15px",
  fontWeight: 500,
  minHeight: "44px",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
};
const serviceLink: CSSProperties = {
  textDecoration: "none",
  padding: "11px 14px",
  borderRadius: "12px",
  fontSize: "15px",
  fontWeight: 500,
  minHeight: "44px",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
};
const solutionLink: CSSProperties = {
  textDecoration: "none",
  color: "#FFFFFF",
  padding: "11px 12px",
  borderRadius: "12px",
  fontSize: "15px",
  minHeight: "44px",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

function sectionFor(path: string): Section {
  if (/^\/(about|team|careers|branches)/.test(path)) return "company";
  if (/^\/(services|solutions)/.test(path)) return "services";
  if (path.startsWith("/hospitality")) return "hospitality";
  if (path.startsWith("/insights")) return "insights";
  if (path.startsWith("/faqs")) return "faqs";
  if (path.startsWith("/contact")) return "contact";
  return null;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform 0.2s" }}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState<Menu>(null);
  const [svc, setSvc] = useState(0);
  const active = sectionFor(pathname);

  // close menus when navigating
  useEffect(() => setOpen(null), [pathname]);

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (m: Exclude<Menu, null>) => (e: MouseEvent) => {
    e.stopPropagation();
    setSvc(0);
    setOpen((cur) => (cur === m ? null : m));
  };
  const itemStyle = (s: Section): CSSProperties => ({
    ...navItem,
    borderBottom: `2px solid ${active === s ? BLUE : "transparent"}`,
    color: active === s ? "#FFFFFF" : "#C5C8CD",
  });
  const stop = (e: MouseEvent) => e.stopPropagation();
  const current = services[svc];

  return (
    <div style={{ width: "100%", color: "#FFFFFF", position: "relative", zIndex: 50 }}>
      <div style={{ background: "#08111F", color: "#C5C8CD", fontSize: "13px" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "10px 24px", display: "flex", flexWrap: "wrap", gap: "8px 24px", justifyContent: "space-between", alignItems: "center" }}>
          <span>Kota, Rajasthan · Serving hotels &amp; enterprises across India</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            <a href="tel:+919252252525" style={{ color: "#E9EEF3", textDecoration: "none" }}>+91 92522 52525</a>
            <a href="mailto:info@magnifyinggroup.com" style={{ color: "#E9EEF3", textDecoration: "none" }}>info@magnifyinggroup.com</a>
          </div>
        </div>
      </div>

      <header style={{ background: "#08111F", borderBottom: "1px solid #1C3046" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "18px 24px", display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "#FFFFFF" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/site/logo.png" alt="Magnifying Group" width={188} height={44} style={{ display: "block", height: "44px", width: "auto" }} />
          </Link>

          <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: "4px 22px", fontSize: "15px", fontWeight: 500, alignItems: "center" }}>
            <button type="button" aria-expanded={open === "company"} onClick={toggle("company")} style={itemStyle("company")}>
              Company<Chevron open={open === "company"} />
            </button>
            <button type="button" aria-expanded={open === "services"} onClick={toggle("services")} style={itemStyle("services")}>
              Services<Chevron open={open === "services"} />
            </button>
            <Link href="/hospitality" aria-current={active === "hospitality" ? "page" : undefined} style={itemStyle("hospitality")}>Hospitality</Link>
            <button type="button" aria-expanded={open === "insights"} onClick={toggle("insights")} style={itemStyle("insights")}>
              Insights<Chevron open={open === "insights"} />
            </button>
            <Link href="/faqs" aria-current={active === "faqs" ? "page" : undefined} style={itemStyle("faqs")}>FAQs</Link>
            <Link href="/contact" aria-current={active === "contact" ? "page" : undefined} style={itemStyle("contact")}>Contact</Link>
          </nav>

          <Link href="/contact" style={{ background: GRAD_PRIMARY, color: "#FFFFFF", textDecoration: "none", fontWeight: 600, fontSize: "15px", padding: "12px 20px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>
            Get a free quote
          </Link>
        </div>
      </header>

      <div style={{ position: "relative", maxWidth: "1240px", margin: "0 auto" }}>
        {open === "company" && (
          <div onClick={stop} style={{ ...panelBox, left: "270px" }}>
            {companyLinks.map((l) => (
              <Link key={l.name} href={l.href} style={panelLink}>{l.name}</Link>
            ))}
          </div>
        )}

        {open === "insights" && (
          <div onClick={stop} style={{ ...panelBox, left: "560px" }}>
            {insightsLinks.map((l) => (
              <Link key={l.name} href={l.href} style={panelLink}>{l.name}</Link>
            ))}
          </div>
        )}

        {open === "services" && (
          <div onClick={stop} style={{ position: "absolute", top: "8px", left: "270px", display: "flex", background: "#102238", color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", boxShadow: "0 28px 70px rgba(7,19,31,0.28)", overflow: "hidden" }}>
            <div style={{ width: "330px", padding: "12px", display: "flex", flexDirection: "column", borderRight: "1px solid rgba(255,255,255,0.1)" }}>
              <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C5C8CD", padding: "8px 14px" }}>All services</span>
              {services.map((s, i) => (
                <Link key={s.href} href={s.href} onMouseEnter={() => setSvc(i)} onFocus={() => setSvc(i)}
                  style={{ ...serviceLink, ...(i === svc ? { background: "#0B192C", color: BLUE } : { color: "#FFFFFF" }) }}>
                  <span>{s.name}</span>
                  {s.solutions.length > 0 && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  )}
                </Link>
              ))}
            </div>
            <div style={{ width: "360px", padding: "20px 20px 16px", background: "#0F1F33", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontWeight: 700, fontSize: "18px", padding: "4px 12px 10px" }}>{current.name}</span>
              {current.solutions.map((sol) => (
                <Link key={sol.href} href={sol.href} style={solutionLink}>
                  <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "99px", background: BLUE }} />
                  {sol.name}
                </Link>
              ))}
              {current.blurb && <span style={{ padding: "4px 12px", color: "#C5C8CD", fontSize: "14px" }}>{current.blurb}</span>}
              <Link href={current.href} style={{ marginTop: "auto", padding: "12px", fontWeight: 600, fontSize: "14px", color: "#FFFFFF", minHeight: "44px", boxSizing: "border-box", display: "flex", alignItems: "center" }}>
                View {current.name} →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
