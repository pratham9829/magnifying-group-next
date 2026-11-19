import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import FaqItem from "@/components/FaqItem";

export const metadata: Metadata = {
  title: "FAQs — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Working_on_a_laptop_while_enjoying_a_cup_of_coffee_at_home.jpg/960px-Working_on_a_laptop_while_enjoying_a_cup_of_coffee_at_home.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
            <Link href="/" style={{"color": "#C5C8CD"}}>
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{"color": "#FFFFFF"}}>
              FAQs
            </span>
          </nav>
          <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>
            Frequently asked questions
          </h1>
          <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
            Quick answers about our services, support and how we work.
          </p>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(58px, 7.74vw, 96px) 24px"}}>
        <div className="mg-split" style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexWrap": "wrap", "gap": "48px", "alignItems": "flex-start"}}>
          <div style={{"flex": "999 1 560px", "minWidth": "0", "display": "flex", "flexDirection": "column", "borderTop": "1px solid rgba(255,255,255,0.1)"}}>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"Do you only work with hotels?"} answer={"No. Hospitality is our specialty, but we also deliver IT, security and cloud solutions for offices and enterprises."} defaultOpen={true} />
            </div>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"Which areas do you serve?"} answer={"We are based in Kota, Rajasthan, and work with a network of 250+ channel partners. [Confirm service regions here.]"} defaultOpen={false} />
            </div>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"Is the site assessment really free?"} answer={"Yes — we visit, understand your needs and share a clear proposal with no obligation."} defaultOpen={false} />
            </div>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"What is included in an AMC?"} answer={"Preventive maintenance visits, troubleshooting and support for the systems covered. [Add AMC tiers and response times.]"} defaultOpen={false} />
            </div>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"Can you work with equipment we already have?"} answer={"Yes. We assess existing hardware and only recommend replacing what genuinely needs it."} defaultOpen={false} />
            </div>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"Do you handle CCTV and networking in the same project?"} answer={"Yes — one team plans network, CCTV, AV, electrical and cloud together, so nothing falls between vendors."} defaultOpen={false} />
            </div>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"How do you dispose of old IT equipment?"} answer={"Through our ITAD service: inventory, secure data wiping and responsible recycling with documentation."} defaultOpen={false} />
            </div>
            <div style={{"borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
              <FaqItem question={"How do I get a quote?"} answer={"Fill in the quote form, call +91 92522 52525 or email info@magnifyinggroup.com."} defaultOpen={false} />
            </div>
          </div>
          <aside className="mg-card" style={{"flex": "1 1 300px", "background": "#08111F", "color": "#FFFFFF", "borderRadius": "18px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
            <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "24px"}}>
              Still have a question?
            </span>
            <span style={{"color": "#C5C8CD"}}>
              Our team will get back to you within one working day.
            </span>
            <a href="tel:+919252252525" style={{"color": "#FFFFFF", "fontWeight": "600", "minHeight": "44px", "display": "inline-flex", "alignItems": "center"}}>
              +91 92522 52525
            </a>
            <Link href="/contact" style={{"alignSelf": "flex-start", "background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "12px 20px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center"}}>
              Contact us
            </Link>
          </aside>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
