import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Cybersecurity Solutions (iSecure) — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "#08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexWrap": "wrap", "gap": "40px", "alignItems": "center"}}>
          <div style={{"flex": "999 1 560px", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
            <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
              <Link href="/" style={{"color": "#C5C8CD"}}>
                Home
              </Link>
              <span aria-hidden="true">
                /
              </span>
              <Link href="/services" style={{"color": "#C5C8CD"}}>
                Services
              </Link>
              <span aria-hidden="true">
                /
              </span>
              <span style={{"color": "#FFFFFF"}}>
                Cybersecurity Solutions (iSecure)
              </span>
            </nav>
            <span className="mg-pill" style={{"alignSelf": "flex-start", "border": "1px solid #2D4A66", "color": "#5CB0E9", "fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.1em", "textTransform": "uppercase", "padding": "8px 14px", "borderRadius": "999px"}}>
              Security &amp; surveillance
            </span>
            <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 64px)", "lineHeight": "1.04", "letterSpacing": "-0.03em"}}>
              Cybersecurity Solutions (iSecure)
            </h1>
            <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
              Keep guest data, business systems and devices protected from threats.
            </p>
            <div className="mg-btn-row" style={{"display": "flex", "flexWrap": "wrap", "gap": "14px"}}>
              <Link href="/contact" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Request a quote
              </Link>
              <a href="tel:+919252252525" style={{"border": "1px solid #3C5A78", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Call +91 92522 52525
              </a>
            </div>
          </div>
          <div role="img" aria-label="Cybersecurity Solutions (iSecure)" className="mg-media" style={{"flex": "1 1 360px", "minHeight": "300px", "borderRadius": "16px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "14px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Locked_computer_laptop.jpg/960px-Locked_computer_laptop.jpg') center / cover no-repeat"}}>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(58px, 7.74vw, 96px) 24px"}}>
        <div className="mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "flex-start"}}>
          <div style={{"flex": "999 1 560px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "64px"}}>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "16px"}}>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>
                Overview
              </h2>
              <p style={{"margin": "0", "color": "#C5C8CD", "fontSize": "17px"}}>
                iSecure brings together firewalls, endpoint protection and security hardening so your network is protected at every layer — with clear reporting on what is covered.
              </p>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "20px"}}>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>
                Our solutions
              </h2>
              <div className="mg-snap" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", "gap": "16px"}}>
                <Link href="/solutions/firewall-utm" style={{"background": "#08111F", "color": "#FFFFFF", "textDecoration": "none", "borderRadius": "16px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
                  <div role="img" aria-label="Firewall & UTM" style={{"height": "130px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Cisco_ASA_5510.jpg/960px-Cisco_ASA_5510.jpg') center / cover no-repeat"}}>
                  </div>
                  <div style={{"padding": "20px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                    <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "19px", "lineHeight": "1.25"}}>
                      Firewall &amp; UTM
                    </span>
                    <span style={{"color": "#5CB0E9", "fontWeight": "600", "fontSize": "14px"}}>
                      Explore →
                    </span>
                  </div>
                </Link>
                <Link href="/solutions/endpoint-protection" style={{"background": "#08111F", "color": "#FFFFFF", "textDecoration": "none", "borderRadius": "16px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
                  <div role="img" aria-label="Endpoint Protection" style={{"height": "130px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Secured_laptop.jpg/960px-Secured_laptop.jpg') center / cover no-repeat"}}>
                  </div>
                  <div style={{"padding": "20px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                    <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "19px", "lineHeight": "1.25"}}>
                      Endpoint Protection
                    </span>
                    <span style={{"color": "#5CB0E9", "fontWeight": "600", "fontSize": "14px"}}>
                      Explore →
                    </span>
                  </div>
                </Link>
                <Link href="/solutions/email-security" style={{"background": "#08111F", "color": "#FFFFFF", "textDecoration": "none", "borderRadius": "16px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
                  <div role="img" aria-label="Email Security" style={{"height": "130px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Backlit_keyboard.jpg/960px-Backlit_keyboard.jpg') center / cover no-repeat"}}>
                  </div>
                  <div style={{"padding": "20px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                    <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "19px", "lineHeight": "1.25"}}>
                      Email Security
                    </span>
                    <span style={{"color": "#5CB0E9", "fontWeight": "600", "fontSize": "14px"}}>
                      Explore →
                    </span>
                  </div>
                </Link>
                <Link href="/solutions/security-audit" style={{"background": "#08111F", "color": "#FFFFFF", "textDecoration": "none", "borderRadius": "16px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
                  <div role="img" aria-label="Security Audit" style={{"height": "130px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Hacker_typing_on_a_Linux_laptop_full_of_stickers.jpg/960px-Hacker_typing_on_a_Linux_laptop_full_of_stickers.jpg') center / cover no-repeat"}}>
                  </div>
                  <div style={{"padding": "20px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                    <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "19px", "lineHeight": "1.25"}}>
                      Security Audit
                    </span>
                    <span style={{"color": "#5CB0E9", "fontWeight": "600", "fontSize": "14px"}}>
                      Explore →
                    </span>
                  </div>
                </Link>
              </div>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "20px"}}>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>
                What’s included
              </h2>
              <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", "gap": "14px"}}>
                <div style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "20px", "display": "flex", "gap": "12px", "alignItems": "flex-start"}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "0 0 auto", "marginTop": "2px"}}>
                    <path d="M5 12l5 5L20 7">
                    </path>
                  </svg>
                  <span style={{"fontWeight": "500"}}>
                    Next-gen firewalls
                  </span>
                </div>
                <div style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "20px", "display": "flex", "gap": "12px", "alignItems": "flex-start"}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "0 0 auto", "marginTop": "2px"}}>
                    <path d="M5 12l5 5L20 7">
                    </path>
                  </svg>
                  <span style={{"fontWeight": "500"}}>
                    Endpoint &amp; antivirus protection
                  </span>
                </div>
                <div style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "20px", "display": "flex", "gap": "12px", "alignItems": "flex-start"}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "0 0 auto", "marginTop": "2px"}}>
                    <path d="M5 12l5 5L20 7">
                    </path>
                  </svg>
                  <span style={{"fontWeight": "500"}}>
                    Network security hardening
                  </span>
                </div>
                <div style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "20px", "display": "flex", "gap": "12px", "alignItems": "flex-start"}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{"flex": "0 0 auto", "marginTop": "2px"}}>
                    <path d="M5 12l5 5L20 7">
                    </path>
                  </svg>
                  <span style={{"fontWeight": "500"}}>
                    Security audits &amp; reports
                  </span>
                </div>
              </div>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "20px"}}>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>
                Who it’s for
              </h2>
              <div className="mg-snap" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", "gap": "14px"}}>
                <div className="mg-card" style={{"background": "#08111F", "color": "#FFFFFF", "borderRadius": "14px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
                  <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px"}}>
                    Hotels &amp; resorts
                  </span>
                  <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                    Separate guest and staff networks; protecting payment and guest data.
                  </span>
                </div>
                <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
                  <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px"}}>
                    Enterprises &amp; offices
                  </span>
                  <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                    Protecting business data, email and remote access.
                  </span>
                </div>
              </div>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "20px"}}>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>
                How we deliver
              </h2>
              <div className="mg-grid-2" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", "gap": "20px"}}>
                <div style={{"borderTop": "3px solid rgba(255,255,255,0.3)", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                  <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9"}}>
                    01
                  </span>
                  <span style={{"fontWeight": "600", "fontSize": "18px"}}>
                    Site survey
                  </span>
                  <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                    We assess what you have and what you need.
                  </span>
                </div>
                <div style={{"borderTop": "3px solid rgba(255,255,255,0.3)", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                  <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9"}}>
                    02
                  </span>
                  <span style={{"fontWeight": "600", "fontSize": "18px"}}>
                    Proposal &amp; install
                  </span>
                  <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                    A clear quote, then a clean, documented install.
                  </span>
                </div>
                <div style={{"borderTop": "3px solid rgba(255,255,255,0.3)", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                  <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9"}}>
                    03
                  </span>
                  <span style={{"fontWeight": "600", "fontSize": "18px"}}>
                    Ongoing support
                  </span>
                  <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                    AMC options keep it running after handover.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <aside style={{"flex": "1 1 300px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
            <nav aria-label="All services" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "12px", "display": "flex", "flexDirection": "column"}}>
              <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "color": "#C5C8CD", "padding": "10px 12px"}}>
                All services
              </span>
              <Link href="/services/it-infrastructure" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                IT Infrastructure Solutions
              </Link>
              <Link href="/services/cybersecurity" aria-current="page" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "color": "#FFFFFF", "fontWeight": "600"}}>
                Cybersecurity Solutions (iSecure)
              </Link>
              <Link href="/services/software-web" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                Software &amp; Website Development
              </Link>
              <Link href="/services/managed-network-amc" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                Managed Network &amp; AMC Services
              </Link>
              <Link href="/services/cctv" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                CCTV Surveillance Solutions
              </Link>
              <Link href="/services/itad" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                IT Asset Disposition (ITAD)
              </Link>
              <Link href="/services/cloud" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                Cloud Solutions
              </Link>
              <Link href="/services/hospitality" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                Professional Services for Hospitality
              </Link>
              <Link href="/services/electrical" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                Electrical Fitting Solutions
              </Link>
              <Link href="/services/consulting" aria-current="false" style={{"textDecoration": "none", "padding": "10px 12px", "borderRadius": "12px", "fontSize": "15px", "minHeight": "44px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "color": "#FFFFFF"}}>
                Technical Consulting &amp; Compliance
              </Link>
            </nav>
            <div className="mg-card" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "borderRadius": "16px", "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "22px", "lineHeight": "1.2"}}>
                Not sure what you need?
              </span>
              <span style={{"fontSize": "15px"}}>
                Book a free site assessment — we’ll tell you honestly.
              </span>
              <Link href="/contact" style={{"alignSelf": "flex-start", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "12px 20px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Book assessment
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
