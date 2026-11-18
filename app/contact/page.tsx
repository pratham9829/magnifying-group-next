import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Contact — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Lone_office_worker_%28Unsplash%29.jpg/960px-Lone_office_worker_%28Unsplash%29.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "72px 24px 140px", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
            <Link href="/" style={{"color": "#C5C8CD"}}>
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{"color": "#FFFFFF"}}>
              Contact
            </span>
          </nav>
          <h1 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>
            Let’s talk about your project.
          </h1>
          <p style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
            Tell us what you need — we’ll reply within one working day with next steps.
          </p>
        </div>
      </section>
      <section style={{"padding": "0 24px 104px"}}>
        <div style={{"maxWidth": "1240px", "margin": "-88px auto 0", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start"}}>
          <form style={{"flex": "999 1 560px", "minWidth": "0", "background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "20px", "padding": "40px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "18px", "boxShadow": "0 20px 50px rgba(11,25,44,0.12)"}}>
            <h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "28px", "letterSpacing": "-0.01em"}}>
              Send an enquiry
            </h2>
            <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "16px"}}>
              <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
                Full name
                <input type="text" style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "color": "#FFFFFF"}} />
              </label>
              <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
                Company / property
                <input type="text" style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "color": "#FFFFFF"}} />
              </label>
              <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
                Phone
                <input type="tel" placeholder="+91" style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "color": "#FFFFFF"}} />
              </label>
              <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
                Email
                <input type="email" style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "color": "#FFFFFF"}} />
              </label>
            </div>
            <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
              Service needed
              <select style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "12px", "padding": "12px 14px", "minHeight": "44px", "boxSizing": "border-box", "background": "#102238", "color": "#FFFFFF"}}>
                <option>
                  IT Infrastructure
                </option>
                <option>
                  Cybersecurity (iSecure)
                </option>
                <option>
                  Software &amp; Web Development
                </option>
                <option>
                  Managed Network &amp; AMC
                </option>
                <option>
                  CCTV Surveillance
                </option>
                <option>
                  IT Asset Disposition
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
            <label style={{"display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "14px", "fontWeight": "500"}}>
              Message
              <textarea rows={5} placeholder="Property size, timeline, what you have today…" style={{"border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "8px", "padding": "12px 14px", "boxSizing": "border-box", "color": "#FFFFFF", "resize": "vertical"}}>
              </textarea>
            </label>
            <button type="submit" style={{"alignSelf": "flex-start", "background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "border": "0", "borderRadius": "12px", "padding": "14px 28px", "minHeight": "48px", "fontWeight": "600", "cursor": "pointer"}}>
              Send enquiry
            </button>
          </form>
          <aside style={{"flex": "1 1 320px", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
            <div style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "18px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "color": "#C5C8CD"}}>
                  Call
                </span>
                <a href="tel:+919252252525" style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px", "textDecoration": "none"}}>
                  +91 92522 52525
                </a>
              </div>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "color": "#C5C8CD"}}>
                  Email
                </span>
                <a href="mailto:info@magnifyinggroup.com" style={{"fontWeight": "600", "fontSize": "17px"}}>
                  info@magnifyinggroup.com
                </a>
              </div>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "color": "#C5C8CD"}}>
                  Head office
                </span>
                <address style={{"fontStyle": "normal"}}>
                  349, Shopping Centre, Near Jain Mandir,
                  <br />
                  Kota (Raj.) 324007, India
                </address>
              </div>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}>
                <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "color": "#C5C8CD"}}>
                  Hours
                </span>
                <span>
                  Mon – Sat · 10:00 AM – 7:00 PM
                </span>
              </div>
            </div>
            <a href="https://wa.me/919252252525" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "borderRadius": "18px", "padding": "22px 28px", "textDecoration": "none", "fontWeight": "600", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "minHeight": "44px"}}>
              Chat on WhatsApp{" "}
              <span aria-hidden="true">
                →
              </span>
            </a>
          </aside>
        </div>
      </section>
      <section style={{"padding": "0 24px 104px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <div style={{"height": "380px", "borderRadius": "20px", "overflow": "hidden", "background": "#13243B"}}>
            <iframe title="Magnifying Solutions Pvt. Ltd. on Google Maps" src="https://maps.google.com/maps?q=25.1698665,75.8479927&z=18&hl=en&output=embed" style={{"border": "0", "width": "100%", "height": "100%", "display": "block"}} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen>
            </iframe>
          </div>
          <a href="https://www.google.com/maps/place/Magnifying+Solutions+Pvt.+Ltd./@25.1695752,75.8479424,20z/data=!4m6!3m5!1s0x396f9b2b8ea77cad:0x6d98c76874b4eda8!8m2!3d25.1698665!4d75.8479927!16s%2Fg%2F11jzqqpm4q?hl=en-US" target="_blank" rel="noopener" style={{"alignSelf": "flex-start", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "color": "#FFFFFF", "textDecoration": "none", "fontWeight": "600", "padding": "12px 22px", "borderRadius": "12px", "minHeight": "44px", "boxSizing": "border-box", "display": "inline-flex", "alignItems": "center", "gap": "8px"}}>
            Open in Google Maps / Get directions →
          </a>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
