import Link from "next/link";

export default function ContactCta() {
  return (
    <div style={{"width": "100%", "fontFamily": "'Space Grotesk', system-ui, sans-serif", "color": "#FFFFFF", "background": "#0B192C"}}>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(53px, 7.1vw, 88px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", "gap": "20px"}}>
          <div className="mg-card" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "borderRadius": "20px", "padding": "clamp(24px, 3.55vw, 44px)", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase"}}>
              Have a project in mind?
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "36px", "lineHeight": "1.08", "letterSpacing": "-0.02em"}}>
              Let’s plan your network, security or hotel tech upgrade.
            </h2>
            <Link href="/contact" style={{"alignSelf": "flex-start", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
              Get in touch
            </Link>
          </div>
          <div className="mg-card" style={{"background": "#08111F", "color": "#FFFFFF", "borderRadius": "20px", "padding": "clamp(24px, 3.55vw, 44px)", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Join an amazing journey
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "36px", "lineHeight": "1.08", "letterSpacing": "-0.02em"}}>
              Engineers, technicians and developers — build with us.
            </h2>
            <Link href="/careers" style={{"alignSelf": "flex-start", "border": "1px solid #3C5A78", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "15px 26px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
              See open roles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
