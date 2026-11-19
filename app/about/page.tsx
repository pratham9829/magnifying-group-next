import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import PartnerLogos from "@/components/PartnerLogos";

export const metadata: Metadata = {
  
  title: "About — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Top_Workspace_Office.jpg/960px-Top_Workspace_Office.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
            <Link href="/" style={{"color": "#C5C8CD"}}>
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{"color": "#FFFFFF"}}>
              About us
            </span>
          </nav>
          <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em", "maxWidth": "900px"}}>
            A Kota-built technology partner for India’s hotels and businesses.
          </h1>
          <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "680px"}}>
            Since 2013, Magnifying Group has designed, installed and supported IT, security and cloud systems — one accountable team from first survey to everyday support.
          </p>
        </div>
      </section>
      <section className="mg-px" style={{"padding": "0 24px"}}>
        <div className="mg-grid-2" style={{"maxWidth": "1240px", "margin": "-44px auto 0", "background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "16px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 200px), 1fr))"}}>
          <div style={{"padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "40px", "letterSpacing": "-0.02em"}}>
              2013
            </span>
            <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
              Founded in Kota
            </span>
          </div>
          <div style={{"padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "40px", "letterSpacing": "-0.02em"}}>
              15,000+
            </span>
            <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
              Satisfied clients
            </span>
          </div>
          <div style={{"padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "40px", "letterSpacing": "-0.02em"}}>
              250+
            </span>
            <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
              Channel partners
            </span>
          </div>
          <div style={{"padding": "28px", "borderRight": "1px solid rgba(255,255,255,0.1)", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "40px", "letterSpacing": "-0.02em"}}>
              10
            </span>
            <span style={{"fontSize": "14px", "color": "#C5C8CD"}}>
              Service disciplines
            </span>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div className="mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "56px"}}>
          <div style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Our story
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(30px, 3.4vw, 44px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
              From a single shop in Kota to a pan-India partner network.
            </h2>
            <p style={{"margin": "0", "color": "#C5C8CD", "fontSize": "17px"}}>
              Magnifying Group began in 2013 as a small IT shop in Kota supplying computers and networking to local businesses. Hotels soon became our specialty — they needed Wi-Fi, CCTV, PMS servers and support that worked around the clock. One project led to the next, and our range grew step by step into ten disciplines, from cybersecurity and cloud to software, electrical fitting and IT asset disposition.
            </p>
            <p style={{"margin": "0", "color": "#C5C8CD", "fontSize": "17px"}}>
              Today we work with 250+ channel partners and 25+ service providers to deliver complete technology setups for hotels, resorts and enterprises.
            </p>
          </div>
          <div role="img" aria-label="Magnifying Group team with hotel technology" className="mg-media" style={{"flex": "1 1 420px", "minWidth": "0", "minHeight": "380px", "borderRadius": "16px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "14px", "background": "#13243B url('/images/site/about-two-img-1.jpg') center / cover no-repeat"}}>
          </div>
        </div>
      </section>
      <section id="vision-mission" aria-label="Vision and mission" className="mg-px mg-pb" style={{"padding": "0 24px clamp(62px, 8.39vw, 104px)", "scrollMarginTop": "110px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", "gap": "20px"}}>
          <div className="mg-card" style={{"background": "#08111F", "color": "#FFFFFF", "borderRadius": "20px", "padding": "clamp(24px, 3.55vw, 44px)", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Vision
            </span>
            <p style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "28px", "lineHeight": "1.25"}}>
              To be the most trusted technology partner for hospitality in India — where every guest stay runs on infrastructure that simply works.
            </p>
          </div>
          <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "20px", "padding": "clamp(24px, 3.55vw, 44px)", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Mission
            </span>
            <p style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "28px", "lineHeight": "1.25"}}>
              Deliver future-ready IT, security and cloud solutions with one accountable team, honest pricing and support that shows up.
            </p>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"background": "#102238", "borderTop": "1px solid rgba(255,255,255,0.1)", "borderBottom": "1px solid rgba(255,255,255,0.1)", "padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "44px"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "720px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Core values
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(30px, 3.4vw, 44px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
              What we hold ourselves to.
            </h2>
          </div>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", "gap": "0", "borderTop": "1px solid rgba(255,255,255,0.1)"}}>
            <div style={{"padding": "28px 28px 28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "gap": "18px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "16px", "paddingTop": "3px"}}>
                01
              </span>
              <span style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Integrity
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  Honest advice and transparent quotes — even when the answer is “you don’t need this”.
                </span>
              </span>
            </div>
            <div style={{"padding": "28px 28px 28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "gap": "18px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "16px", "paddingTop": "3px"}}>
                02
              </span>
              <span style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Excellence
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  Clean installs, labelled cabling, documented handovers.
                </span>
              </span>
            </div>
            <div style={{"padding": "28px 28px 28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "gap": "18px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "16px", "paddingTop": "3px"}}>
                03
              </span>
              <span style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Innovation
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  Future-ready choices that won’t need replacing next year.
                </span>
              </span>
            </div>
            <div style={{"padding": "28px 28px 28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "gap": "18px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "16px", "paddingTop": "3px"}}>
                04
              </span>
              <span style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Collaboration
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  Working alongside your staff, architects and other vendors.
                </span>
              </span>
            </div>
            <div style={{"padding": "28px 28px 28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "gap": "18px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "16px", "paddingTop": "3px"}}>
                05
              </span>
              <span style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Customer-centric
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  We measure success by your guests’ and users’ experience.
                </span>
              </span>
            </div>
            <div style={{"padding": "28px 28px 28px 0", "borderBottom": "1px solid rgba(255,255,255,0.1)", "display": "flex", "gap": "18px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "color": "#5CB0E9", "fontSize": "16px", "paddingTop": "3px"}}>
                06
              </span>
              <span style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px"}}>
                  Responsibility
                </span>
                <span style={{"color": "#C5C8CD", "fontSize": "15px"}}>
                  Safe, compliant disposal of old IT assets through our ITAD service.
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(62px, 8.39vw, 104px) 24px"}}>
        <div className="mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "center"}}>
          <div role="img" aria-label="Gaurav Jain, Founder & Director" className="mg-portrait" style={{"flex": "0 0 auto", "width": "260px", "height": "300px", "borderRadius": "16px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "14px", "background": "#13243B url('/images/site/founder.png') center / contain no-repeat"}}>
          </div>
          <div style={{"flex": "1 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Leadership
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "40px", "letterSpacing": "-0.02em"}}>
              Gaurav Jain
            </h2>
            <span style={{"color": "#C5C8CD"}}>
              Founder &amp; Director
            </span>
            <p style={{"margin": "0", "color": "#C5C8CD", "fontSize": "17px", "maxWidth": "640px"}}>
              Gaurav Jain founded Magnifying Group in Kota in 2013 with a simple belief: hotels and growing businesses deserve enterprise-grade technology and one accountable partner to call. He leads the company's strategy, OEM relationships and key hospitality projects, and still gets involved in solution design for clients across India.
            </p>
            <Link href="/team" style={{"fontWeight": "600", "minHeight": "44px", "display": "inline-flex", "alignItems": "center"}}>
              Read founder profile →
            </Link>
          </div>
        </div>
      </section>
      <PartnerLogos />
      <ContactCta />
    </>
  );
}
