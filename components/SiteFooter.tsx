import Link from "next/link";
import type { CSSProperties } from "react";

type FooterLink = { label: string; href: string; external?: boolean };

const LINK_GROUPS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Vision & mission", href: "/about#vision-mission" },
      { label: "Our founder", href: "/team" },
      { label: "Our branches", href: "/branches" },
      { label: "Careers", href: "/careers" },
      { label: "Our work", href: "/our-work" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "All services", href: "/services" },
      { label: "IT infrastructure", href: "/services/it-infrastructure" },
      { label: "Hospitality", href: "/hospitality" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Contact us", href: "/contact" },
      { label: "Terms & conditions", href: "#top", external: true },
      { label: "Privacy policy", href: "#top", external: true },
    ],
  },
];

const REGISTRATION: [string, string][] = [
  ["GST No.", "08AAICM6240R1ZT"],
  ["CIN", "U72900RJ2013PTC042680"],
  ["LEI No.", "9845005A8A677RC78F93"],
  ["SAN No.", "8006560058000014"],
];

const CREDENTIALS = ["ISO 9001:2008 Certified", "250+ Channel Partners", "Serving clients since 2013"];

const PHONE = { label: "+91 92522 52525", href: "tel:+919252252525" };
const EMAIL = { label: "enquiry@magnifyinggroup.com", href: "mailto:enquiry@magnifyinggroup.com" };
const EMAIL_GENERAL = { label: "info@magnifyinggroup.com", href: "mailto:info@magnifyinggroup.com" };
const ADDRESS = "349, Shopping Centre, Near Jain Mandir, Kota (Raj.) 324007";
const TAGLINE = "Empowering hotels & enterprises with IT, security and digital solutions since 2013.";

function FooterAnchor({ link, className, style }: { link: FooterLink; className?: string; style?: CSSProperties }) {
  return link.external ? (
    <a href={link.href} className={className} style={style}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={className} style={style}>
      {link.label}
    </Link>
  );
}

function RegistrationList() {
  return (
    <dl className="mg-foot-reg">
      <dt className="mg-foot-reg-title">Magnifying Solutions Private Limited</dt>
      {REGISTRATION.map(([label, value]) => (
        <div key={label} style={{ display: "contents" }}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Chevron() {
  return (
    <svg className="mg-foot-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const linkStyle: CSSProperties = { color: "#C5C8CD", textDecoration: "none" };

export default function SiteFooter() {
  return (
    <footer className="mg-px mg-pt mg-foot" style={{ background: "#08111F", color: "#C5C8CD", padding: "clamp(31px, 4.52vw, 56px) 24px 32px", fontSize: "14px" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }} className="mg-foot-inner">
        {/* ---------- Desktop / tablet ---------- */}
        <div className="mg-foot-desktop" style={{ display: "flex", flexWrap: "wrap", gap: "40px", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "12px", maxWidth: "340px" }}>
            <span className="mg-foot-brand">Magnifying Group</span>
            <span>{TAGLINE}</span>
            <span><strong style={{ color: "#FFFFFF", fontWeight: 600 }}>Registered address:</strong> {ADDRESS}</span>
            <RegistrationList />
          </div>
          {LINK_GROUPS.map((group) => (
            <div key={group.title} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ color: "#FFFFFF", fontWeight: 600 }}>{group.title}</span>
              {group.links.map((link) => (
                <FooterAnchor key={link.label} link={link} style={linkStyle} />
              ))}
            </div>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ color: "#FFFFFF", fontWeight: 600 }}>Contact</span>
            <a href={PHONE.href} style={linkStyle}>{PHONE.label}</a>
            <a href={EMAIL.href} style={linkStyle}>{EMAIL.label}</a>
            <a href={EMAIL_GENERAL.href} style={linkStyle}>{EMAIL_GENERAL.label}</a>
            <Link href="/contact#email-directory" style={{ ...linkStyle, color: "#5CB0E9" }}>All department emails →</Link>
          </div>
        </div>

        {/* ---------- Phone ---------- */}
        <div className="mg-foot-mobile">
          <div className="mg-foot-intro">
            <span className="mg-foot-brand">Magnifying Group</span>
            <p>{TAGLINE}</p>
          </div>

          <div className="mg-foot-quick">
            <a href={PHONE.href} className="mg-foot-quick-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              <span>
                <small>Call us</small>
                {PHONE.label}
              </span>
            </a>
            <a href={EMAIL.href} className="mg-foot-quick-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              <span>
                <small>Enquiries</small>
                {EMAIL.label}
              </span>
            </a>
            <a href={EMAIL_GENERAL.href} className="mg-foot-quick-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              <span>
                <small>General</small>
                {EMAIL_GENERAL.label}
              </span>
            </a>
            <Link href="/contact#email-directory" className="mg-foot-more">All department emails →</Link>
            <address className="mg-foot-address">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span><strong style={{ color: "#FFFFFF", fontWeight: 600 }}>Registered address:</strong> {ADDRESS}</span>
            </address>
          </div>

          <nav aria-label="Footer" className="mg-foot-acc">
            {LINK_GROUPS.map((group) => (
              <details key={group.title}>
                <summary>
                  {group.title}
                  <Chevron />
                </summary>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <FooterAnchor link={link} />
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <details>
              <summary>
                Company details
                <Chevron />
              </summary>
              <RegistrationList />
            </details>
          </nav>
        </div>

        {/* ---------- Shared ---------- */}
        <div className="mg-foot-creds" style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
          <span className="mg-foot-creds-label">Credentials</span>
          {CREDENTIALS.map((c) => (
            <span key={c} className="mg-foot-chip">{c}</span>
          ))}
        </div>
        <div className="mg-foot-bottom" style={{ borderTop: "1px solid #1C3046", paddingTop: "20px", display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "space-between", color: "#9FB0C2" }}>
          <span>© 2026 Magnifying Group Private Limited. All rights reserved.</span>
          <span>Kota, Rajasthan</span>
        </div>
      </div>
    </footer>
  );
}
