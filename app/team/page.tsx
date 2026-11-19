import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Our Founder — Magnifying Group",
  description: "Meet Gaurav Jain, Founder & Director of Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Meeting_room%2C_table_and_paper_board.jpg/960px-Meeting_room%2C_table_and_paper_board.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
            <Link href="/" style={{"color": "#C5C8CD"}}>
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{"color": "#FFFFFF"}}>
              Our founder
            </span>
          </nav>
          <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em", "maxWidth": "900px"}}>
            Meet our founder.
          </h1>
          <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
            The vision behind Magnifying Group, building one accountable technology partner in Kota since 2013.
          </p>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(58px, 7.74vw, 96px) 24px clamp(62px, 8.39vw, 104px)"}}>
        <div className="mg-card mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "center", "background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "20px", "padding": "clamp(22px, 3.23vw, 40px)", "boxSizing": "border-box"}}>
          <div role="img" aria-label="Gaurav Jain, Founder & Director" className="mg-portrait" style={{"flex": "0 0 auto", "width": "240px", "height": "280px", "borderRadius": "14px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "14px", "background": "#13243B url('/images/site/founder.png') center / contain no-repeat"}}>
          </div>
          <div style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Founder &amp; Director
            </span>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "40px", "letterSpacing": "-0.02em"}}>
              Gaurav Jain
            </h2>
            <p style={{"margin": "0", "color": "#C5C8CD", "fontSize": "17px", "maxWidth": "620px"}}>
              Gaurav Jain founded Magnifying Group in Kota in 2013 with a simple belief: hotels and growing businesses deserve enterprise-grade technology and one accountable partner to call. He leads the company's strategy, OEM relationships and key hospitality projects, and still gets involved in solution design for clients across India.
            </p>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
