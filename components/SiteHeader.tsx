"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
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
      style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform 0.2s", flexShrink: 0 }}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState<Menu>(null);
  const [svc, setSvc] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<Menu>(null);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const active = sectionFor(pathname);

  // compact header once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // full-screen menu: lock page scroll, move focus in, restore focus on close
  useEffect(() => {
    const root = document.documentElement;
    if (mobileOpen) {
      root.classList.add("mg-menu-open");
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    } else {
      root.classList.remove("mg-menu-open");
      document.body.style.overflow = "";
      if (wasOpen.current) toggleRef.current?.focus({ preventScroll: true });
    }
    wasOpen.current = mobileOpen;
    return () => {
      root.classList.remove("mg-menu-open");
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // menu is mobile-only: close it if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // close menus when navigating
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  // close desktop dropdowns on outside click / Escape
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

  // close mobile menu on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const toggle = (m: Exclude<Menu, null>) => (e: MouseEvent) => {
    e.stopPropagation();
    setSvc(0);
    setOpen((cur) => (cur === m ? null : m));
  };
  const toggleMobileSection = (m: Exclude<Menu, null>) =>
    setMobileSection((cur) => (cur === m ? null : m));
  const itemStyle = (s: Section): CSSProperties => ({
    ...navItem,
    borderBottom: `2px solid ${active === s ? BLUE : "transparent"}`,
    color: active === s ? "#FFFFFF" : "#C5C8CD",
  });
  const stop = (e: MouseEvent) => e.stopPropagation();
  // Same-page links (e.g. /about#vision-mission while on /about) don't change
  // the pathname, so close menus on click instead of waiting for navigation.
  const closeAll = () => {
    setOpen(null);
    setMobileOpen(false);
    setMobileSection(null);
  };
  const current = services[svc];

  return (
    <div className="mg-header" data-scrolled={scrolled ? "true" : undefined} style={{ width: "100%", color: "#FFFFFF", position: "relative", zIndex: 50 }}>
      <div className="mg-topbar" style={{ background: "#08111F", color: "#C5C8CD", fontSize: "13px" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "10px 24px", display: "flex", flexWrap: "wrap", gap: "8px 24px", justifyContent: "space-between", alignItems: "center" }}>
          <span className="mg-topbar-tagline">Kota, Rajasthan · Serving hotels &amp; enterprises across India</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px" }}>
            <a href="tel:+919252252525" style={{ color: "#E9EEF3", textDecoration: "none" }}>+91 92522 52525</a>
            <a href="mailto:enquiry@magnifyinggroup.com" style={{ color: "#E9EEF3", textDecoration: "none" }}>enquiry@magnifyinggroup.com</a>
            <a href="mailto:info@magnifyinggroup.com" style={{ color: "#E9EEF3", textDecoration: "none" }}>info@magnifyinggroup.com</a>
          </div>
        </div>
      </div>

      <header className="mg-header-bar" style={{ background: "#08111F", borderBottom: "1px solid #1C3046" }}>
        <div className="mg-header-row" style={{ maxWidth: "1240px", margin: "0 auto", padding: "18px 24px", display: "flex", gap: "16px 32px", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "#FFFFFF", flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mg-logo" src="/images/site/logo.png" alt="Magnifying Group" width={188} height={44} style={{ display: "block", height: "44px", width: "auto" }} />
          </Link>

          <nav aria-label="Main" className="mg-desktop-only" style={{ gap: "4px 22px", fontSize: "15px", fontWeight: 500, alignItems: "center" }}>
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

          <Link href="/contact" className="mg-desktop-only" style={{ background: GRAD_PRIMARY, color: "#FFFFFF", textDecoration: "none", fontWeight: 600, fontSize: "15px", padding: "12px 20px", borderRadius: "12px", minHeight: "44px", boxSizing: "border-box", alignItems: "center" }}>
            Get a free quote
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="mg-mobile-only mg-menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mg-mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            style={{ width: "48px", height: "48px", borderRadius: "12px", border: "1px solid #1C3046", background: "#102238", color: "#FFFFFF", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>

      </header>

      {mobileOpen && (
        <div id="mg-mobile-menu" className="mg-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mg-menu-top">
            <Link href="/" onClick={() => setMobileOpen(false)} style={{ display: "flex" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/site/logo.png" alt="Magnifying Group" width={188} height={44} style={{ display: "block", height: "34px", width: "auto" }} />
            </Link>
            <button ref={closeRef} type="button" aria-label="Close menu" onClick={() => setMobileOpen(false)} className="mg-menu-close">
              <MenuIcon open />
            </button>
          </div>

          <nav aria-label="Mobile" className="mg-menu-list">
            {([
              { kind: "group", key: "company", label: "Company", links: companyLinks },
              { kind: "group", key: "services", label: "Services", links: [{ name: "All services", href: "/services" }, ...services] },
              { kind: "link", key: "hospitality", label: "Hospitality", href: "/hospitality" },
              { kind: "group", key: "insights", label: "Insights", links: insightsLinks },
              { kind: "link", key: "faqs", label: "FAQs", href: "/faqs" },
              { kind: "link", key: "contact", label: "Contact", href: "/contact" },
            ] as const).map((item, i) => {
              const isActive = active === item.key;
              if (item.kind === "link") {
                return (
                  <Link key={item.key} href={item.href} className="mg-menu-row" data-active={isActive || undefined}
                    aria-current={isActive ? "page" : undefined} style={{ ["--i" as string]: i }}>
                    {item.label}
                  </Link>
                );
              }
              const expanded = mobileSection === item.key;
              return (
                <div key={item.key} className="mg-menu-group" style={{ ["--i" as string]: i }}>
                  <button type="button" className="mg-menu-row" data-active={isActive || undefined}
                    aria-expanded={expanded} aria-controls={`mg-sub-${item.key}`}
                    onClick={() => toggleMobileSection(item.key)}>
                    {item.label}
                    <span className="mg-menu-plus" aria-hidden="true" data-open={expanded || undefined} />
                  </button>
                  {expanded && (
                    <div id={`mg-sub-${item.key}`} className="mg-menu-sub">
                      {item.links.map((l) => (
                        <Link key={l.name + l.href} href={l.href} onClick={closeAll} aria-current={pathname === l.href ? "page" : undefined}>{l.name}</Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mg-menu-foot">
            <Link href="/contact" className="mg-menu-cta">Get a free quote</Link>
            <div className="mg-menu-contact">
              <a href="tel:+919252252525">+91 92522 52525</a>
              <a href="mailto:enquiry@magnifyinggroup.com">enquiry@magnifyinggroup.com</a>
              <a href="mailto:info@magnifyinggroup.com">info@magnifyinggroup.com</a>
            </div>
          </div>
        </div>
      )}

      <div className="mg-desktop-only" style={{ position: "relative", maxWidth: "1240px", margin: "0 auto" }}>
        {open === "company" && (
          <div onClick={stop} style={{ ...panelBox, left: "270px" }}>
            {companyLinks.map((l) => (
              <Link key={l.name} href={l.href} onClick={closeAll} style={panelLink}>{l.name}</Link>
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
