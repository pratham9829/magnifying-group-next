import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Magnifying Group — Homepage",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section id="top" style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Lobby_of_The_Oberoi%2C_Bangalore.jpg/960px-Lobby_of_The_Oberoi%2C_Bangalore.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(53px, 7.1vw, 88px) 24px clamp(40px, 5.81vw, 72px)", "display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "flex-start"}}>
          <div style={{"flex": "999 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "28px"}}>
            <span className="mg-pill" style={{"alignSelf": "flex-start", "border": "1px solid #2D4A66", "color": "#5CB0E9", "fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.1em", "textTransform": "uppercase", "padding": "8px 14px", "borderRadius": "999px"}}>
              Complete technology solutions · Since 2013
            </span>
            <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5.2vw, 72px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>
              IT, security &amp; cloud that keeps your hotel running.
            </h1>
            <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "600px"}}>
              Network, servers, AV, CCTV and cloud — designed, installed and supported by one team. Built for hotels and resorts, trusted by enterprises.
            </p>
            <div className="mg-btn-row" style={{"display": "flex", "flexWrap": "wrap", "gap": "14px"}}>
              <a href="#quote" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Get a free site assessment
              </a>
              <a href="#services" style={{"border": "1px solid #3C5A78", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Explore services
              </a>
            </div>
            <div className="mg-stats" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", "gap": "0", "marginTop": "24px", "borderTop": "1px solid #1F3650"}}>
              <div style={{"padding": "22px 16px 0 0", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "36px", "letterSpacing": "-0.02em"}}>
                  15,000+
                </span>
                <span style={{"fontSize": "14px", "color": "#9FB0C2"}}>
                  Satisfied clients
                </span>
              </div>
              <div style={{"padding": "22px 16px 0 0", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "36px", "letterSpacing": "-0.02em"}}>
                  250+
                </span>
                <span style={{"fontSize": "14px", "color": "#9FB0C2"}}>
                  Channel partners
                </span>
              </div>
              <div style={{"padding": "22px 16px 0 0", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "36px", "letterSpacing": "-0.02em"}}>
                  25+
                </span>
                <span style={{"fontSize": "14px", "color": "#9FB0C2"}}>
                  Service providers
                </span>
              </div>
              <div style={{"padding": "22px 16px 0 0", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "36px", "letterSpacing": "-0.02em"}}>
                  2013
                </span>
                <span style={{"fontSize": "14px", "color": "#9FB0C2"}}>
                  Delivering since
                </span>
              </div>
            </div>
          </div>
          <form id="quote" className="mg-card" style={{"flex": "1 1 360px", "background": "#102238", "color": "#FFFFFF", "borderRadius": "16px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "16px", "boxShadow": "0 24px 60px rgba(0,0,0,0.35)"}}>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}>
              <h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "24px", "letterSpacing": "-0.01em"}}>
                Get a free quote
              </h2>
              <p style={{"margin": "0", "fontSize": "14px", "color": "#C5C8CD"}}>
                Tell us about your property. We reply within one working day.
              </p>
            </div>
            <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
              Your name
              <input type="text" placeholder="Full name" style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "background": "#102238", "color": "#FFFFFF"}} />
            </label>
            <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
              Phone
              <input type="tel" placeholder="+91" style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "background": "#102238", "color": "#FFFFFF"}} />
            </label>
            <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
              Property type
              <select style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "background": "#102238", "color": "#FFFFFF"}}>
                <option>
                  Hotel / Resort
                </option>
                <option>
                  Enterprise / Office
                </option>
                <option>
                  Other
                </option>
              </select>
            </label>
            <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
              What do you need?
              <select style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "background": "#102238", "color": "#FFFFFF"}}>
                <option>
                  IT Infrastructure
                </option>
                <option>
                  Cybersecurity (iSecure)
                </option>
                <option>
                  Software &amp; Website Development
                </option>
                <option>
                  Managed Network &amp; AMC
                </option>
                <option>
                  CCTV Surveillance
                </option>
                <option>
                  IT Asset Disposition (ITAD)
                </option>
                <option>
                  Cloud Solutions
                </option>
                <option>
                  Hospitality Services
                </option>
                <option>
                  Electrical Fitting
                </option>
                <option>
                  Consulting &amp; Compliance
                </option>
              </select>
            </label>
            <button type="submit" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "border": "0", "borderRadius": "12px", "padding": "14px 20px", "minHeight": "48px", "fontWeight": "600", "fontSize": "16px", "cursor": "pointer"}}>
              Request my quote
            </button>
            <span style={{"fontSize": "12px", "color": "#C5C8CD"}}>
              Or call{" "}
              <a href="tel:+919252252525" style={{"color": "#FFFFFF", "fontWeight": "600"}}>
                +91 92522 52525
              </a>
            </span>
          </form>
        </div>
      </section>
      <section id="hospitality" className="mg-px mg-pt mg-pb" style={{"padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div className="mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center"}}>
          <div style={{"flex": "1 1 440px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Smart infrastructure for hospitality
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 3.6vw, 48px)", "lineHeight": "1.08", "letterSpacing": "-0.02em"}}>
              Your complete technology partner — from lobby Wi-Fi to the server room.
            </h2>
            <p className="mg-lead" style={{"margin": "0", "fontSize": "18px", "color": "#C5C8CD"}}>
              Guests notice when the Wi-Fi drops, the TV won't cast or the door camera is dark. We set up and look after the whole stack so your team can focus on hospitality, not hardware.
            </p>
            <a href="#contact" style={{"alignSelf": "flex-start", "fontWeight": "600", "color": "#FFFFFF", "minHeight": "44px", "display": "inline-flex", "alignItems": "center"}}>
              Talk to a hospitality specialist →
            </a>
          </div>
          <div className="mg-grid-2" style={{"flex": "1 1 520px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", "gap": "16px"}}>
            <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"width": "40px", "height": "40px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5h.01">
                  </path>
                </svg>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px"}}>
                Network &amp; Wi-Fi
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Reliable guest and staff networks across rooms, lobby and lawns.
              </span>
            </div>
            <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"width": "40px", "height": "40px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01">
                  </path>
                </svg>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px"}}>
                Servers
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                On-site servers set up, secured and monitored.
              </span>
            </div>
            <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"width": "40px", "height": "40px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 5h18v12H3zM8 21h8M12 17v4">
                  </path>
                </svg>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px"}}>
                AV systems
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Rooms, banquets and conference halls that just work.
              </span>
            </div>
            <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"width": "40px", "height": "40px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 7h11v10H3zM14 10l7-3v10l-7-3">
                  </path>
                </svg>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px"}}>
                CCTV &amp; security
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Coverage you can check from your phone.
              </span>
            </div>
            <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"width": "40px", "height": "40px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 18a5 5 0 01-.5-10A6 6 0 0118 9a4.5 4.5 0 01-1 9z">
                  </path>
                </svg>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px"}}>
                Cloud
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Backups and apps that stay up when hardware doesn’t.
              </span>
            </div>
            <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "padding": "22px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"width": "40px", "height": "40px", "borderRadius": "10px", "background": "#08111F", "display": "inline-flex", "alignItems": "center", "justifyContent": "center"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3h6v4H9zM5 5h4M15 5h4v16H5V5M9 13l2 2 4-4">
                  </path>
                </svg>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "18px"}}>
                AMC support
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                One number to call, with ongoing maintenance.
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="mg-px mg-pt mg-pb" style={{"background": "#102238", "padding": "clamp(62px, 8.39vw, 104px) 24px", "borderTop": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
          <div style={{"display": "flex", "flexWrap": "wrap", "gap": "24px", "justifyContent": "space-between", "alignItems": "flex-end"}}>
            <div style={{"flex": "1 1 520px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
              <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                Our services
              </span>
              <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 3.6vw, 48px)", "lineHeight": "1.08", "letterSpacing": "-0.02em"}}>
                Ten disciplines. One accountable team.
              </h2>
            </div>
            <p style={{"flex": "1 1 360px", "margin": "0", "color": "#C5C8CD", "fontSize": "17px"}}>
              Comprehensive IT, security and cloud solutions for hospitality and enterprises — so you never juggle five vendors again.
            </p>
          </div>
          <div className="mg-snap mg-snap-cells" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(min(100%, 270px), 1fr))", "gap": "0", "borderTop": "1px solid rgba(255,255,255,0.1)", "borderLeft": "1px solid rgba(255,255,255,0.1)"}}>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  01
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                IT Infrastructure
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Design and setup of networks, servers and end-user hardware.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  02
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                Cybersecurity (iSecure)
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Firewalls, endpoint protection and security hardening.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  03
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                Software &amp; Website Development
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Websites and custom software for your business.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5h.01">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  04
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                Managed Network &amp; AMC
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Ongoing monitoring, maintenance and support contracts.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 7h11v10H3zM14 10l7-3v10l-7-3">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  05
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                CCTV Surveillance
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Camera systems planned, installed and maintained.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 19h10l3-5M4 14l3-6h4M17 5l3 5-2 4M12 3l-2 4h5">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  06
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                IT Asset Disposition (ITAD)
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Safe, compliant retirement of old IT equipment.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 18a5 5 0 01-.5-10A6 6 0 0118 9a4.5 4.5 0 01-1 9z">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  07
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                Cloud Solutions
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Migration, hosting and backup in the cloud.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 18h16M6 18a6 6 0 0112 0M12 12V9M10 6h4">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  08
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                Hospitality Services
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Complete technology setup for hotels and resorts.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  09
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                Electrical Fitting
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Electrical work to support your IT and AV installs.
              </span>
            </a>
            <a href="#quote" style={{"textDecoration": "none", "color": "#FFFFFF", "padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "200px", "boxSizing": "border-box"}}>
              <span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5CB0E9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3h6v4H9zM5 5h4M15 5h4v16H5V5M9 13l2 2 4-4">
                  </path>
                </svg>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontSize": "14px", "color": "#9AA3AE"}}>
                  10
                </span>
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "20px", "lineHeight": "1.2"}}>
                Consulting &amp; Compliance
              </span>
              <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
                Technical advice and help meeting compliance needs.
              </span>
            </a>
          </div>
        </div>
      </section>
      <section id="process" className="mg-px mg-pt mg-pb" style={{"padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "720px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              How we work
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(32px, 3.6vw, 48px)", "lineHeight": "1.08", "letterSpacing": "-0.02em"}}>
              Seamless delivery, start to support.
            </h2>
          </div>
          <div className="mg-snap" style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", "gap": "24px"}}>
            <div style={{"borderTop": "3px solid rgba(255,255,255,0.3)", "paddingTop": "24px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <span className="mg-num" style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "56px", "lineHeight": "1", "color": "#5CB0E9"}}>
                01
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "24px"}}>
                Assess
              </span>
              <span style={{"fontSize": "16px", "color": "#C5C8CD"}}>
                We visit your property, map what you have and understand what you need.
              </span>
            </div>
            <div style={{"borderTop": "3px solid rgba(255,255,255,0.3)", "paddingTop": "24px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <span className="mg-num" style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "56px", "lineHeight": "1", "color": "#5CB0E9"}}>
                02
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "24px"}}>
                Design &amp; deploy
              </span>
              <span style={{"fontSize": "16px", "color": "#C5C8CD"}}>
                One plan, one team — network, security, AV and cloud installed together.
              </span>
            </div>
            <div style={{"borderTop": "3px solid rgba(255,255,255,0.3)", "paddingTop": "24px", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
              <span className="mg-num" style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "56px", "lineHeight": "1", "color": "#5CB0E9"}}>
                03
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "24px"}}>
                Support
              </span>
              <span style={{"fontSize": "16px", "color": "#C5C8CD"}}>
                AMC and managed services keep everything running after go-live.
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="mg-px mg-pb" style={{"padding": "0 24px clamp(62px, 8.39vw, 104px)"}}>
        <div className="mg-card mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "background": "#08111F", "color": "#FFFFFF", "borderRadius": "24px", "padding": "clamp(35px, 5.16vw, 64px) clamp(31px, 4.52vw, 56px)", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "center"}}>
          <div role="img" aria-label="Gaurav Jain, Founder & Director" className="mg-portrait" style={{"flex": "0 0 auto", "width": "220px", "height": "260px", "borderRadius": "16px", "display": "flex", "alignItems": "center", "justifyContent": "center", "textAlign": "center", "fontSize": "13px", "padding": "16px", "boxSizing": "border-box", "background": "#13243B url('/images/site/founder.png') center / contain no-repeat"}}>
          </div>
          <div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Why Magnifying Group
            </span>
            <p className="mg-quote" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(24px, 2.6vw, 34px)", "lineHeight": "1.25", "letterSpacing": "-0.01em"}}>
              “Technology should never be the reason a guest has a bad stay or a business loses a day. We design it properly, install it cleanly and stay on call long after go-live.”
            </p>
            <div style={{"display": "flex", "flexDirection": "column"}}>
              <span style={{"fontWeight": "600"}}>
                Gaurav Jain
              </span>
              <span style={{"color": "#9FB0C2", "fontSize": "14px"}}>
                Founder &amp; Director, Magnifying Group Pvt. Ltd.
              </span>
            </div>
            <div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px", "marginTop": "8px"}}>
              <span style={{"border": "1px solid #2D4A66", "borderRadius": "999px", "padding": "8px 14px", "fontSize": "14px", "color": "#E9EEF3"}}>
                Since 2013
              </span>
              <span style={{"border": "1px solid #2D4A66", "borderRadius": "999px", "padding": "8px 14px", "fontSize": "14px", "color": "#E9EEF3"}}>
                One accountable team
              </span>
              <span style={{"border": "1px solid #2D4A66", "borderRadius": "999px", "padding": "8px 14px", "fontSize": "14px", "color": "#E9EEF3"}}>
                Hospitality specialists
              </span>
              <span style={{"border": "1px solid #2D4A66", "borderRadius": "999px", "padding": "8px 14px", "fontSize": "14px", "color": "#E9EEF3"}}>
                Pan-India partner network
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="mg-px mg-pt mg-pb" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "padding": "clamp(53px, 7.1vw, 88px) 24px"}}>
        <div className="mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "flex-start", "justifyContent": "space-between"}}>
          <div style={{"flex": "1 1 480px", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(34px, 4vw, 56px)", "lineHeight": "1.04", "letterSpacing": "-0.02em", "color": "#FFFFFF"}}>
              Ready to upgrade your IT, security or hospitality tech?
            </h2>
            <div className="mg-btn-row" style={{"display": "flex", "flexWrap": "wrap", "gap": "14px"}}>
              <a href="#quote" style={{"background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Get a free quote
              </a>
              <a href="tel:+919252252525" style={{"border": "1.5px solid rgba(255,255,255,0.3)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
                Call +91 92522 52525
              </a>
            </div>
          </div>
          <address style={{"flex": "0 1 360px", "fontStyle": "normal", "display": "flex", "flexDirection": "column", "gap": "14px", "color": "#FFFFFF", "fontSize": "16px"}}>
            <span style={{"fontWeight": "600", "fontSize": "13px", "letterSpacing": "0.12em", "textTransform": "uppercase"}}>
              Visit us
            </span>
            <span>
              349, Shopping Centre, Near Jain Mandir,
              <br />
              Kota (Raj.) 324007, India
            </span>
            <a href="mailto:info@magnifyinggroup.com" style={{"color": "#FFFFFF", "fontWeight": "600"}}>
              info@magnifyinggroup.com
            </a>
          </address>
        </div>
      </section>
    </>
  );
}
