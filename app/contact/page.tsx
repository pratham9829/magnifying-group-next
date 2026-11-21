import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = {
  title: "Contact — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

type DeptContact = { phone: string; role?: string };
type Department = { title: string; blurb: string; email?: string; contacts: DeptContact[] };

const emailDirectory: { label: string; email: string }[] = [
  { label: "General enquiries", email: "enquiry@magnifyinggroup.com" },
  { label: "Sales", email: "sales@magnifyinggroup.com" },
  { label: "Service & support", email: "service@magnifyinggroup.com" },
  { label: "Accounts", email: "accounts@magnifyinggroup.com" },
  { label: "Finance (CFO)", email: "cfo@magnifyinggroup.com" },
  { label: "Store", email: "store@magnifyinggroup.com" },
  { label: "Factory", email: "factory@magnifyinggroup.com" },
];

const departments: Department[] = [
  {
    title: "Accounts Department",
    blurb: "Invoices, billing and account queries",
    email: "accounts@magnifyinggroup.com",
    contacts: [
      { phone: "7374006421" },
      { phone: "7374006440" },
      
      { phone: "8000197997", role: "Office" },
    ],
  },
  {
    title: "CCTV Technical Support",
    blurb: "CCTV installation, troubleshooting and technical support",
    contacts: [
      { phone: "7374006423" },
      { phone: "7374006424" },
      { phone: "7374006425" },
      { phone: "7374006426" },
    ],
  },
  {
    title: "Marketing/Sales",
    blurb: "New projects, quotes and sales",
    email: "sales@magnifyinggroup.com",
    contacts: [{ phone: "7374006433" }, { phone: "7374006437" }],
  },
  {
    title: "IT",
    blurb: "IT products, networking and IT projects",
    contacts: [{ phone: "7374006435" }],
  },
  {
    title: "Hardware Service",
    blurb: "IT hardware repair and servicing",
    email: "service@magnifyinggroup.com",
    contacts: [{ phone: "7374006422", role: "IT Hardware" }],
  },
  {
    title: "Service Call Registration",
    blurb: "Log a new service or support request",
    email: "service@magnifyinggroup.com",
    contacts: [{ phone: "7374006434" }],
  },
  {
    title: "Service/Replacement",
    blurb: "Product service, replacement and warranty claims",
    contacts: [],
  },
  {
    title: "Payment Follow-up",
    blurb: "Payment status and follow-up calls",
    contacts: [],
  },
  {
    title: "Logistics & Transportation",
    blurb: "Deliveries, dispatch and pickups",
    contacts: [{ phone: "7374006439" }],
  },
];

const formatPhone = (p: string) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Lone_office_worker_%28Unsplash%29.jpg/960px-Lone_office_worker_%28Unsplash%29.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(84px, 11.29vw, 140px)", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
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
          <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>
            Let’s talk about your project.
          </h1>
          <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
            Tell us what you need — we’ll reply within one working day with next steps.
          </p>
        </div>
      </section>
      <section className="mg-px mg-pb" style={{"padding": "0 24px clamp(62px, 8.39vw, 104px)"}}>
        <div style={{"maxWidth": "1240px", "margin": "calc(-1 * clamp(48px, 7.1vw, 88px)) auto 0", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start"}}>
          <form className="mg-card" style={{"flex": "999 1 560px", "minWidth": "0", "background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "20px", "padding": "clamp(22px, 3.23vw, 40px)", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "18px", "boxShadow": "0 20px 50px rgba(11,25,44,0.12)"}}>
            <h2 className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "28px", "letterSpacing": "-0.01em"}}>
              Send an enquiry
            </h2>
            <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", "gap": "16px"}}>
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
            <div className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "18px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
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
      <section aria-labelledby="dept-contacts-heading" className="mg-px mg-pb" style={{"padding": "0 24px clamp(62px, 8.39vw, 104px)"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "36px"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "720px"}}>
            <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
              Department contacts
            </span>
            <h2 id="dept-contacts-heading" className="mg-h2" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontSize": "clamp(30px, 3.4vw, 44px)", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
              Reach the right team directly.
            </h2>
            <p style={{"margin": "0", "color": "#C5C8CD", "fontSize": "17px"}}>
              Call the department that handles your request for the fastest response.
            </p>
          </div>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", "gap": "20px"}}>
            {departments.map((dept) => (
              <article key={dept.title} className="mg-card" style={{"background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "18px", "padding": "26px", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
                <header style={{"display": "flex", "flexDirection": "column", "gap": "4px", "paddingBottom": "16px", "borderBottom": "1px solid rgba(255,255,255,0.1)"}}>
                  <h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "21px", "letterSpacing": "-0.01em"}}>
                    {dept.title}
                  </h3>
                  <span style={{"fontSize": "14px", "color": "#9FB0C2"}}>
                    {dept.blurb}
                  </span>
                  {dept.email ? (
                    <a href={`mailto:${dept.email}`} style={{"fontSize": "14px", "fontWeight": "600", "color": "#5CB0E9", "textDecoration": "none", "marginTop": "6px", "minHeight": "32px", "display": "inline-flex", "alignItems": "center"}}>
                      {dept.email}
                    </a>
                  ) : null}
                </header>
                {dept.contacts.length === 0 ? (
                  <p style={{"margin": "0", "minHeight": "44px", "display": "flex", "alignItems": "center", "fontSize": "15px", "color": "#9FB0C2"}}>
                    Number coming soon
                  </p>
                ) : null}
                <ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
                  {dept.contacts.map((c) => (
                    <li key={c.phone} style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap"}}>
                      <a href={`tel:+91${c.phone}`} aria-label={`Call ${dept.title}${c.role ? ` (${c.role})` : ""}, ${formatPhone(c.phone)}`} style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "17px", "textDecoration": "none", "color": "#FFFFFF", "minHeight": "44px", "display": "inline-flex", "alignItems": "center", "whiteSpace": "nowrap"}}>
                        {formatPhone(c.phone)}
                      </a>
                      {c.role ? (
                        <span style={{"fontSize": "12px", "fontWeight": "600", "color": "#5CB0E9", "background": "rgba(92,176,233,0.12)", "borderRadius": "999px", "padding": "2px 10px"}}>
                          {c.role}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div id="email-directory" style={{"display": "flex", "flexDirection": "column", "gap": "16px", "scrollMarginTop": "96px"}}>
            <h3 style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "21px", "letterSpacing": "-0.01em"}}>
              Email directory
            </h3>
            <ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", "gap": "12px"}}>
              {emailDirectory.map((e) => (
                <li key={e.email}>
                  <a href={`mailto:${e.email}`} style={{"display": "flex", "flexDirection": "column", "gap": "2px", "padding": "14px 18px", "background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "14px", "textDecoration": "none", "overflowWrap": "normal"}}>
                    <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.04em", "color": "#9FB0C2"}}>
                      {e.label}
                    </span>
                    <span style={{"fontWeight": "600", "fontSize": "15px", "color": "#FFFFFF"}}>
                      {e.email}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pb" style={{"padding": "0 24px clamp(62px, 8.39vw, 104px)"}}>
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
