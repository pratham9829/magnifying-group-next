import Link from "next/link";

export default function SiteFooter() {
  return (
    <>
      <footer className="mg-px mg-pt" style={{"background": "#08111F", "color": "#C5C8CD", "padding": "clamp(31px, 4.52vw, 56px) 24px 32px", "fontSize": "14px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
          <div className="mg-split mg-footer-cols" style={{"display": "flex", "flexWrap": "wrap", "gap": "40px", "justifyContent": "space-between"}}>
            <div style={{"flex": "1 1 280px", "display": "flex", "flexDirection": "column", "gap": "12px", "maxWidth": "340px"}}>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "20px", "color": "#FFFFFF"}}>
                Magnifying Group
              </span>
              <span>
                Empowering hotels &amp; enterprises with IT, security and digital solutions since 2013.
              </span>
              <span>
                349, Shopping Centre, Near Jain Mandir, Kota (Raj.) 324007
              </span>
              <dl style={{"margin": "8px 0 0", "paddingTop": "14px", "borderTop": "1px solid #1C3046", "display": "grid", "gridTemplateColumns": "auto 1fr", "gap": "6px 14px", "fontSize": "13px"}}>
                <dt style={{"gridColumn": "1 / -1", "color": "#FFFFFF", "fontWeight": "600", "marginBottom": "2px"}}>
                  Magnifying Solutions Pvt. Ltd.
                </dt>
                {[
                  ["GST No.", "08AAICM6240R1ZT"],
                  ["CIN", "U72900RJ2013PTC042680"],
                  ["LEI No.", "9845005A8A677RC78F93"],
                  ["SAN No.", "8006560058000014"],
                ].map(([label, value]) => (
                  <div key={label} style={{"display": "contents"}}>
                    <dt style={{"color": "#9FB0C2"}}>
                      {label}
                    </dt>
                    <dd style={{"margin": "0", "color": "#E9EEF3", "fontVariantNumeric": "tabular-nums", "wordBreak": "break-all"}}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"color": "#FFFFFF", "fontWeight": "600"}}>
                Company
              </span>
              <Link href="/about" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                About us
              </Link>
              <Link href="/team" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Team
              </Link>
              <Link href="/branches" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Our branches
              </Link>
              <Link href="/careers" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Careers
              </Link>
              <Link href="/insights" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Insights
              </Link>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"color": "#FFFFFF", "fontWeight": "600"}}>
                Solutions
              </span>
              <Link href="/services" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                All services
              </Link>
              <Link href="/services/it-infrastructure" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                IT infrastructure
              </Link>
              <Link href="/hospitality" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Hospitality
              </Link>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"color": "#FFFFFF", "fontWeight": "600"}}>
                Support
              </span>
              <Link href="/faqs" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                FAQs
              </Link>
              <Link href="/contact" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Contact us
              </Link>
              <a href="#top" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Terms &amp; conditions
              </a>
              <a href="#top" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                Privacy policy
              </a>
            </div>
            <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
              <span style={{"color": "#FFFFFF", "fontWeight": "600"}}>
                Contact
              </span>
              <a href="tel:+919252252525" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                +91 92522 52525
              </a>
              <a href="mailto:info@magnifyinggroup.com" style={{"color": "#C5C8CD", "textDecoration": "none"}}>
                info@magnifyinggroup.com
              </a>
            </div>
          </div>
          <div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px", "alignItems": "center"}}>
            <span style={{"color": "#9FB0C2", "fontSize": "12px", "letterSpacing": "0.12em", "textTransform": "uppercase", "marginRight": "8px"}}>
              Credentials
            </span>
            <span style={{"border": "1px solid #3C5A78", "borderRadius": "8px", "padding": "8px 14px", "color": "#E9EEF3"}}>
              ISO 9001:2008 Certified
            </span>
            <span style={{"border": "1px solid #3C5A78", "borderRadius": "8px", "padding": "8px 14px", "color": "#E9EEF3"}}>
              250+ Channel Partners
            </span>
            <span style={{"border": "1px solid #3C5A78", "borderRadius": "8px", "padding": "8px 14px", "color": "#E9EEF3"}}>
              Serving clients since 2013
            </span>
          </div>
          <div style={{"borderTop": "1px solid #1C3046", "paddingTop": "20px", "display": "flex", "flexWrap": "wrap", "gap": "12px", "justifyContent": "space-between", "color": "#9FB0C2"}}>
            <span>
              © 2026 Magnifying Group Private Limited. All rights reserved. ·{" "}
              <Link href="/image-credits" style={{"color": "#9FB0C2"}}>
                Image credits
              </Link>
            </span>
            <span>
              Kota, Rajasthan
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
