import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Hospitality — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Taj_Lake_Palace_Udaipur_from_City_Palace.jpg/960px-Taj_Lake_Palace_Udaipur_from_City_Palace.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
            <Link href="/" style={{"color": "#C5C8CD"}}>
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{"color": "#FFFFFF"}}>
              Hospitality
            </span>
          </nav>
          <span className="mg-pill" style={{"alignSelf": "flex-start", "border": "1px solid #2D4A66", "color": "#5CB0E9", "fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.1em", "textTransform": "uppercase", "padding": "8px 14px", "borderRadius": "999px"}}>
            Industry · Hotels &amp; resorts
          </span>
          <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em", "maxWidth": "960px"}}>
            Smart IT infrastructure for modern hospitality.
          </h1>
          <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "680px"}}>
            Complete setup of network, servers, AV, security and cloud for hotels — every touchpoint of the guest journey, handled by one team.
          </p>
          <div className="mg-btn-row" style={{"display": "flex", "flexWrap": "wrap", "gap": "14px"}}>
            <Link href="/contact" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
              Plan my property
            </Link>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "44px"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "760px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Across the guest journey
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(30px, 3.4vw, 44px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
              From the gate to the guest room to the back office.
            </h2>
          </div>
          <div style={{"display": "flex", "flexDirection": "column", "borderTop": "1px solid rgba(255,255,255,0.1)"}}>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px 40px", "padding": "28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "alignItems": "baseline"}}>
              <span style={{"flex": "0 0 56px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "18px"}}>
                01
              </span>
              <span style={{"flex": "1 1 240px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "26px", "letterSpacing": "-0.01em"}}>
                Arrival &amp; perimeter
              </span>
              <span style={{"flex": "2 1 360px", "color": "#C5C8CD"}}>
                Gates, parking and entrances covered by cameras you can view remotely.
              </span>
              <span style={{"flex": "1 1 260px", "display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  CCTV
                </span>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  Access points
                </span>
              </span>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px 40px", "padding": "28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "alignItems": "baseline"}}>
              <span style={{"flex": "0 0 56px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "18px"}}>
                02
              </span>
              <span style={{"flex": "1 1 240px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "26px", "letterSpacing": "-0.01em"}}>
                Lobby &amp; reception
              </span>
              <span style={{"flex": "2 1 360px", "color": "#C5C8CD"}}>
                Fast Wi-Fi for guests and a dependable network for front-desk systems.
              </span>
              <span style={{"flex": "1 1 260px", "display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  Guest Wi-Fi
                </span>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  Front-desk network
                </span>
              </span>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px 40px", "padding": "28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "alignItems": "baseline"}}>
              <span style={{"flex": "0 0 56px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "18px"}}>
                03
              </span>
              <span style={{"flex": "1 1 240px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "26px", "letterSpacing": "-0.01em"}}>
                Guest rooms
              </span>
              <span style={{"flex": "2 1 360px", "color": "#C5C8CD"}}>
                Seamless room-to-room coverage and in-room entertainment that works.
              </span>
              <span style={{"flex": "1 1 260px", "display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  Wi-Fi
                </span>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  In-room AV
                </span>
              </span>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px 40px", "padding": "28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "alignItems": "baseline"}}>
              <span style={{"flex": "0 0 56px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "18px"}}>
                04
              </span>
              <span style={{"flex": "1 1 240px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "26px", "letterSpacing": "-0.01em"}}>
                Banquets &amp; conferences
              </span>
              <span style={{"flex": "2 1 360px", "color": "#C5C8CD"}}>
                Projection, sound and connectivity ready for events and meetings.
              </span>
              <span style={{"flex": "1 1 260px", "display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  AV systems
                </span>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  Event Wi-Fi
                </span>
              </span>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px 40px", "padding": "28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "alignItems": "baseline"}}>
              <span style={{"flex": "0 0 56px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "18px"}}>
                05
              </span>
              <span style={{"flex": "1 1 240px", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "26px", "letterSpacing": "-0.01em"}}>
                Back office &amp; server room
              </span>
              <span style={{"flex": "2 1 360px", "color": "#C5C8CD"}}>
                Servers, firewalls and cloud backups that keep operations safe.
              </span>
              <span style={{"flex": "1 1 260px", "display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  Servers
                </span>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  iSecure
                </span>
                <span style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "999px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "500"}}>
                  Cloud
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"background": "#08111F", "color": "#FFFFFF", "padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
          <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(30px, 3.4vw, 44px)", "lineHeight": "1.1", "letterSpacing": "-0.02em", "maxWidth": "760px"}}>
            Built for every kind of property.
          </h2>
          <div className="mg-snap" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", "gap": "20px"}}>
            <div style={{"background": "#102238", "border": "1px solid #1F3650", "borderRadius": "18px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
              <div role="img" aria-label="Business hotel" style={{"height": "180px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://upload.wikimedia.org/wikipedia/commons/1/1e/Trident_Hotel_Guragon_India_%2814561879156%29.jpg') center / cover no-repeat"}}>
              </div>
              <div style={{"padding": "26px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Business &amp; city hotels
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  High-density Wi-Fi, conference AV and secure business networks.
                </span>
              </div>
            </div>
            <div style={{"background": "#102238", "border": "1px solid #1F3650", "borderRadius": "18px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
              <div role="img" aria-label="Desert camp" style={{"height": "180px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Jaisalmer_Desert_Tent.jpg/960px-Jaisalmer_Desert_Tent.jpg') center / cover no-repeat"}}>
              </div>
              <div style={{"padding": "26px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Resorts &amp; desert camps
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  Long-range outdoor coverage across spread-out properties.
                </span>
              </div>
            </div>
            <div style={{"background": "#102238", "border": "1px solid #1F3650", "borderRadius": "18px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
              <div role="img" aria-label="Heritage hotel" style={{"height": "180px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/The_Lallgarh_Palace-A_Heritage_Hotel%2C_Bikaner%2C_Rajasthan%2C_India.jpg/960px-The_Lallgarh_Palace-A_Heritage_Hotel%2C_Bikaner%2C_Rajasthan%2C_India.jpg') center / cover no-repeat"}}>
              </div>
              <div style={{"padding": "26px", "display": "flex", "flexDirection": "column", "gap": "8px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Heritage &amp; boutique stays
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  Discreet installs that respect the character of the building.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div className="mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "flex-start"}}>
          <div style={{"flex": "1 1 400px", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Opening a new property?
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(30px, 3.4vw, 44px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
              Your pre-opening tech checklist, handled.
            </h2>
            <p style={{"margin": "0", "color": "#C5C8CD", "fontSize": "17px"}}>
              We coordinate with your architect, interior team and opening date, so the technology is ready before your first guest arrives.
            </p>
            <Link href="/contact" style={{"alignSelf": "flex-start", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
              Talk to a specialist
            </Link>
          </div>
          <ul style={{"flex": "1 1 480px", "margin": "0", "padding": "0", "listStyle": "none", "background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "18px"}}>
            <li className="mg-px" style={{"display": "flex", "gap": "14px", "alignItems": "center", "padding": "18px 24px", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7">
                </path>
              </svg>
              <span style={{"fontWeight": "500"}}>
                Network &amp; Wi-Fi design
              </span>
            </li>
            <li className="mg-px" style={{"display": "flex", "gap": "14px", "alignItems": "center", "padding": "18px 24px", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7">
                </path>
              </svg>
              <span style={{"fontWeight": "500"}}>
                Structured cabling &amp; server room
              </span>
            </li>
            <li className="mg-px" style={{"display": "flex", "gap": "14px", "alignItems": "center", "padding": "18px 24px", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7">
                </path>
              </svg>
              <span style={{"fontWeight": "500"}}>
                CCTV coverage plan
              </span>
            </li>
            <li className="mg-px" style={{"display": "flex", "gap": "14px", "alignItems": "center", "padding": "18px 24px", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7">
                </path>
              </svg>
              <span style={{"fontWeight": "500"}}>
                In-room &amp; banquet AV
              </span>
            </li>
            <li className="mg-px" style={{"display": "flex", "gap": "14px", "alignItems": "center", "padding": "18px 24px", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7">
                </path>
              </svg>
              <span style={{"fontWeight": "500"}}>
                Cybersecurity &amp; guest network separation
              </span>
            </li>
            <li className="mg-px" style={{"display": "flex", "gap": "14px", "alignItems": "center", "padding": "18px 24px", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7">
                </path>
              </svg>
              <span style={{"fontWeight": "500"}}>
                AMC from day one
              </span>
            </li>
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
