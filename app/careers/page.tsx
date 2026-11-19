import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import CareersDialogs from "@/components/CareersDialogs";

export const metadata: Metadata = {
  title: "Careers — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://upload.wikimedia.org/wikipedia/commons/0/0f/Design_team.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
            <Link href="/" style={{"color": "#C5C8CD"}}>
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{"color": "#FFFFFF"}}>
              Careers
            </span>
          </nav>
          <span className="mg-pill" style={{"alignSelf": "flex-start", "border": "1px solid #2D4A66", "color": "#5CB0E9", "fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.1em", "textTransform": "uppercase", "padding": "8px 14px", "borderRadius": "999px"}}>
            Join an amazing journey
          </span>
          <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em", "maxWidth": "900px"}}>
            Build the tech that keeps hotels running.
          </h1>
          <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
            Real projects, hands-on learning and a team that has your back. Grow with Magnifying Group in Kota.
          </p>
          <a href="#openings" style={{"alignSelf": "flex-start", "background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
            See open roles
          </a>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(58px, 7.74vw, 96px) 24px clamp(26px, 3.87vw, 48px)"}}>
        <div className="mg-snap" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", "gap": "20px"}}>
          <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px"}}>
              Real projects
            </span>
            <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
              Work on live hotel and enterprise installs from your first month.
            </span>
          </div>
          <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px"}}>
              Learn across disciplines
            </span>
            <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
              Networking, security, CCTV, cloud and AV — all under one roof.
            </span>
          </div>
          <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px"}}>
              Growth path
            </span>
            <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
              Hands-on training with senior engineers, support for OEM certifications, and a clear path from technician to project lead.
            </span>
          </div>
          <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px"}}>
              Close-knit team
            </span>
            <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
              A local team where your work is seen and valued.
            </span>
          </div>
        </div>
      </section>
      <section id="openings" className="mg-px mg-pt mg-pb" style={{"padding": "clamp(26px, 3.87vw, 48px) 24px clamp(62px, 8.39vw, 104px)"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "28px"}}>
          <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>
            Open roles
          </h2>
          <div style={{"display": "flex", "flexDirection": "column", "borderTop": "1px solid rgba(255,255,255,0.1)"}}>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px 32px", "alignItems": "center", "padding": "24px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <span style={{"flex": "2 1 280px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                Network Engineer
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Infrastructure
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Kota · Full-time
              </span>
              <button type="button" data-apply="Network Engineer" style={{"background": "transparent", "cursor": "pointer", "font": "inherit", "border": "1.5px solid rgba(255,255,255,0.3)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "10px 18px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Apply
              </button>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px 32px", "alignItems": "center", "padding": "24px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <span style={{"flex": "2 1 280px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                CCTV &amp; Security Technician
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Security
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Kota · Full-time
              </span>
              <button type="button" data-apply="CCTV & Security Technician" style={{"background": "transparent", "cursor": "pointer", "font": "inherit", "border": "1.5px solid rgba(255,255,255,0.3)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "10px 18px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Apply
              </button>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px 32px", "alignItems": "center", "padding": "24px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <span style={{"flex": "2 1 280px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                Web Developer
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Software
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Kota · Full-time
              </span>
              <button type="button" data-apply="Web Developer" style={{"background": "transparent", "cursor": "pointer", "font": "inherit", "border": "1.5px solid rgba(255,255,255,0.3)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "10px 18px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Apply
              </button>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px 32px", "alignItems": "center", "padding": "24px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <span style={{"flex": "2 1 280px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                Sales Executive — IT Solutions
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Business
              </span>
              <span style={{"flex": "1 1 140px", "color": "#C5C8CD"}}>
                Kota · Full-time
              </span>
              <button type="button" data-apply="Sales Executive — IT Solutions" style={{"background": "transparent", "cursor": "pointer", "font": "inherit", "border": "1.5px solid rgba(255,255,255,0.3)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "10px 18px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Apply
              </button>
            </div>
          </div>
          <div className="mg-card" style={{"background": "#08111F", "color": "#FFFFFF", "borderRadius": "18px", "padding": "32px", "display": "flex", "flexWrap": "wrap", "gap": "16px 32px", "alignItems": "center", "justifyContent": "space-between"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "22px", "fontWeight": "600"}}>
              Don’t see your role? Send us your CV anyway.
            </span>
            <a id="cv-email" href="mailto:info@magnifyinggroup.com?subject=CV%20submission%20%E2%80%94%20General%20application&body=Hello%20Magnifying%20Group%20team%2C%0A%0APlease%20find%20my%20CV%20attached.%0A%0AName%3A%0APhone%3A%0ARole%20I%20am%20interested%20in%3A%0AYears%20of%20experience%3A%0ACurrent%20city%3A%0A%0AThank%20you." style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "12px 20px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
              Email your CV
            </a>
          </div>
        </div>
      </section>
      <ContactCta />
      <CareersDialogs />
    </>
  );
}
