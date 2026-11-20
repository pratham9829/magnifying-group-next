import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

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

/** Social profiles shown in the footer (open in a new tab). */
const SOCIAL: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/msplhub/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61591811339548",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 8h3V4h-3c-2.76 0-5 2.24-5 5v2H6v4h3v8h4v-8h3l1-4h-4V9c0-.55.45-1 1-1z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/magnifying-solutions-pvt-ltd-40135b451/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="5" cy="5" r="2.2" />
        <path d="M3 9h4v12H3zM10 9h3.8v1.7c.6-1 1.9-2 3.9-2 3.3 0 4.3 2.1 4.3 5.3V21h-4v-6.2c0-1.5-.3-2.8-1.9-2.8-1.7 0-2.1 1.2-2.1 2.8V21h-4z" />
      </svg>
    ),
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@msplhub",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M17.6 7.6C16.4 5.3 14.4 4 12 4 7.6 4 5 7.2 5 12s2.6 8 7 8c3.3 0 5.8-1.8 6.3-4.7.5-3.1-1.6-4.9-4.9-4.9-2.6 0-4.1 1.3-4.1 3 0 1.6 1.4 2.6 3.2 2.5 2.4-.1 3.6-1.9 3.6-5.4" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/Magnifyingsolu",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.7-5.9 6.7H1.4l7.7-8.8L1 2.5h6.8l4.7 6.1zm-1.2 17.1h1.8L6.6 4.3H4.7z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@MagnifyingSolutions-p2l",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M22.5 7.2a2.9 2.9 0 0 0-2-2C18.6 4.7 12 4.7 12 4.7s-6.6 0-8.5.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 1 12a30 30 0 0 0 .5 4.8 2.9 2.9 0 0 0 2 2c1.9.5 8.5.5 8.5.5s6.6 0 8.5-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 23 12a30 30 0 0 0-.5-4.8zM9.8 15.1V8.9l5.4 3.1z" />
      </svg>
    ),
  },
];

function SocialLinks() {
  return (
    <ul className="mg-foot-social" aria-label="Follow Magnifying Group">
      {SOCIAL.map((s) => (
        <li key={s.label}>
          <a href={s.href} aria-label={s.label} title={s.label} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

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
        <div className="mg-foot-bottom" style={{ borderTop: "1px solid #1C3046", paddingTop: "20px", display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "center", color: "#9FB0C2" }}>
          <span>© 2026 Magnifying Group Private Limited. All rights reserved.</span>
          <SocialLinks />
          <span>Kota, Rajasthan</span>
        </div>
      </div>
    </footer>
  );
}
