import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Services — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://upload.wikimedia.org/wikipedia/commons/1/12/Rack_in_wmf_sf_office.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexWrap": "wrap", "gap": "32px", "alignItems": "flex-end", "justifyContent": "space-between"}}>
          <div style={{"flex": "999 1 560px", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
            <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
              <Link href="/" style={{"color": "#C5C8CD"}}>
                Home
              </Link>
              <span aria-hidden="true">
                /
              </span>
              <span style={{"color": "#FFFFFF"}}>
                Services
              </span>
            </nav>
            <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>
              Ten disciplines. One accountable team.
            </h1>
            <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
              Comprehensive IT, security and cloud solutions for hospitality and enterprises — planned together, installed together, supported together.
            </p>
          </div>
          <Link href="/contact" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
            Get a free quote
          </Link>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(58px, 7.74vw, 96px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "72px"}}>
          <div style={{"display": "flex", "flexWrap": "wrap", "gap": "32px"}}>
            <div style={{"flex": "1 1 280px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "14px", "color": "#5CB0E9"}}>
                01
              </span>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "32px", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
                Infrastructure &amp; network
              </h2>
              <p style={{"margin": "0", "color": "#C5C8CD"}}>
                The backbone: wiring, servers, networks and the power behind them.
              </p>
            </div>
            <div className="mg-snap" style={{"flex": "999 1 640px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", "gap": "16px"}}>
              <Link href="/services/it-infrastructure" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  IT Infrastructure
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Design and setup of networks, servers and end-user hardware.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
              <Link href="/services/managed-network-amc" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5h.01">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  Managed Network &amp; AMC
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Monitoring, maintenance and annual support contracts.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
              <Link href="/services/cloud" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 18a5 5 0 01-.5-10A6 6 0 0118 9a4.5 4.5 0 01-1 9z">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  Cloud Solutions
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Migration, hosting and backup in the cloud.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
              <Link href="/services/electrical" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13 2L4 14h7l-1 8 9-12h-7z">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  Electrical Fitting
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Electrical work that supports your IT and AV installs.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
            </div>
          </div>
          <div style={{"display": "flex", "flexWrap": "wrap", "gap": "32px"}}>
            <div style={{"flex": "1 1 280px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "14px", "color": "#5CB0E9"}}>
                02
              </span>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "32px", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
                Security &amp; surveillance
              </h2>
              <p style={{"margin": "0", "color": "#C5C8CD"}}>
                Protecting people, property and data — physical and digital.
              </p>
            </div>
            <div className="mg-snap" style={{"flex": "999 1 640px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", "gap": "16px"}}>
              <Link href="/services/cybersecurity" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  Cybersecurity (iSecure)
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Firewalls, endpoint protection and security hardening.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
              <Link href="/services/cctv" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 7h11v10H3zM14 10l7-3v10l-7-3">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  CCTV Surveillance
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Camera systems planned, installed and maintained.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
              <Link href="/services/itad" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 19h10l3-5M4 14l3-6h4M17 5l3 5-2 4M12 3l-2 4h5">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  IT Asset Disposition
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Safe, compliant retirement of old IT equipment.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
            </div>
          </div>
          <div style={{"display": "flex", "flexWrap": "wrap", "gap": "32px"}}>
            <div style={{"flex": "1 1 280px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "14px", "color": "#5CB0E9"}}>
                03
              </span>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "32px", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
                Digital &amp; advisory
              </h2>
              <p style={{"margin": "0", "color": "#C5C8CD"}}>
                Software, specialist hospitality setups and expert guidance.
              </p>
            </div>
            <div className="mg-snap" style={{"flex": "999 1 640px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", "gap": "16px"}}>
              <Link href="/services/software-web" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  Software &amp; Web Development
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Websites and custom software for your business.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
              <Link href="/services/hospitality" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 18h16M6 18a6 6 0 0112 0M12 12V9M10 6h4">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  Hospitality Services
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Complete technology setup for hotels and resorts.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
              <Link href="/services/consulting" className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "12px", "minHeight": "220px", "boxSizing": "border-box"}}>
                <span style={{"width": "44px", "height": "44px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 3h6v4H9zM5 5h4M15 5h4v16H5V5M9 13l2 2 4-4">
                    </path>
                  </svg>
                </span>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                  Consulting &amp; Compliance
                </span>
                <span style={{"fontSize": "14px", "color": "#C5C8CD", "flexGrow": "1"}}>
                  Technical advice and help meeting compliance needs.
                </span>
                <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                  Explore →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"background": "#102238", "borderTop": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "padding": "clamp(40px, 5.81vw, 72px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "28px"}}>
          <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
            Brands we work with
          </span>
          <div className="mg-grid-3" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(min(100%, 150px), 1fr))", "gap": "12px"}}>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Dell
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              HP
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Lenovo
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Cisco
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Fortinet
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Sophos
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Hikvision
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              CP PLUS
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Microsoft
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              APC
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Epson
            </div>
            <div style={{"height": "72px", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px", "color": "#FFFFFF"}}>
              Ruckus
            </div>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
