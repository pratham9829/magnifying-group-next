import Link from "next/link";
import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import InsightsFilter from "@/components/InsightsFilter";

export const metadata: Metadata = {
  title: "Insights — Magnifying Group",
  description: "Magnifying Group — IT, security, cloud and hospitality technology solutions from Kota, Rajasthan, since 2013.",
};

export default function Page() {
  return (
    <>
      <section style={{"background": "linear-gradient(100deg, rgba(11,25,44,0.95) 0%, rgba(11,25,44,0.85) 50%, rgba(11,25,44,0.55) 100%), url('https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wikimedia_Servers-0001_42.jpg/960px-Wikimedia_Servers-0001_42.jpg') center / cover no-repeat, #08111F", "color": "#FFFFFF"}}>
        <div className="mg-px mg-pt mg-pb" style={{"maxWidth": "1240px", "margin": "0 auto", "padding": "clamp(40px, 5.81vw, 72px) 24px clamp(53px, 7.1vw, 88px)", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <nav aria-label="Breadcrumb" style={{"fontSize": "14px", "color": "#9FB0C2", "display": "flex", "gap": "8px"}}>
            <Link href="/" style={{"color": "#C5C8CD"}}>
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span style={{"color": "#FFFFFF"}}>
              Insights
            </span>
          </nav>
          <h1 className="mg-h1" style={{"margin": "0", "fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "clamp(40px, 5vw, 68px)", "lineHeight": "1.02", "letterSpacing": "-0.03em"}}>
            News &amp; insights
          </h1>
          <p className="mg-lead" style={{"margin": "0", "fontSize": "19px", "color": "#C5C8CD", "maxWidth": "640px"}}>
            Project updates, practical guides and technology tips for hotels and businesses.
          </p>
          <div role="group" aria-label="Filter posts" className="mg-chips" style={{"display": "flex", "flexWrap": "wrap", "gap": "10px", "marginTop": "8px"}}>
            <button type="button" data-filter="all" style={{"background": "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)", "color": "#FFFFFF", "border": "0", "borderRadius": "999px", "padding": "10px 18px", "minHeight": "44px", "fontWeight": "600", "cursor": "pointer"}}>
              All
            </button>
            <button type="button" data-filter="news" style={{"background": "transparent", "color": "#FFFFFF", "border": "1px solid #3C5A78", "borderRadius": "999px", "padding": "10px 18px", "minHeight": "44px", "fontWeight": "500", "cursor": "pointer"}}>
              News
            </button>
            <button type="button" data-filter="guide" style={{"background": "transparent", "color": "#FFFFFF", "border": "1px solid #3C5A78", "borderRadius": "999px", "padding": "10px 18px", "minHeight": "44px", "fontWeight": "500", "cursor": "pointer"}}>
              Guides
            </button>
            <button type="button" data-filter="project" style={{"background": "transparent", "color": "#FFFFFF", "border": "1px solid #3C5A78", "borderRadius": "999px", "padding": "10px 18px", "minHeight": "44px", "fontWeight": "500", "cursor": "pointer"}}>
              Projects
            </button>
          </div>
        </div>
      </section>
      <section className="mg-px mg-pt mg-pb" style={{"padding": "clamp(58px, 7.74vw, 96px) 24px"}}>
        <div style={{"maxWidth": "1240px", "margin": "0 auto", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
          <Link href="/insights/hotel-wifi-planning" data-cat="guide" style={{"display": "flex", "flexWrap": "wrap", "textDecoration": "none", "color": "#FFFFFF", "background": "#102238", "border": "1px solid rgba(255,255,255,0.1)", "borderRadius": "20px", "overflow": "hidden"}}>
            <div role="img" aria-label="Network technician at a server rack" className="mg-media" style={{"flex": "1 1 460px", "minHeight": "320px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "14px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Network_server_and_technician.jpg/960px-Network_server_and_technician.jpg') center / cover no-repeat"}}>
            </div>
            <div style={{"flex": "1 1 420px", "padding": "clamp(24px, 3.55vw, 44px)", "display": "flex", "flexDirection": "column", "gap": "14px", "justifyContent": "center"}}>
              <span style={{"fontSize": "13px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                Featured · Guide
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "700", "fontSize": "34px", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>
                Planning hotel Wi-Fi that guests actually rate well
              </span>
              <span style={{"color": "#C5C8CD"}}>
                Coverage maps, bandwidth per room and captive portals — a practical checklist before you buy a single access point.
              </span>
              <span style={{"fontWeight": "600"}}>
                Read more →
              </span>
            </div>
          </Link>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", "gap": "24px"}}>
            <Link href="/insights/guest-data-protection" style={{"textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "14px"}} data-cat="news">
              <div role="img" aria-label="Article image" style={{"aspectRatio": "16 / 10", "borderRadius": "14px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Optic_fiber_cables_03.jpg/960px-Optic_fiber_cables_03.jpg') center / cover no-repeat"}}>
              </div>
              <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                News
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px", "lineHeight": "1.2"}}>
                What India's new data-protection rules mean for guest data
              </span>
              <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                Read more →
              </span>
            </Link>
            <Link href="/insights/cctv-storage" style={{"textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "14px"}} data-cat="guide">
              <div role="img" aria-label="Article image" style={{"aspectRatio": "16 / 10", "borderRadius": "14px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/The_Crowne_Plaza_Lobby_-_WikiConference_India_2026_-_Kochi_2026-09-03_02514.jpg/960px-The_Crowne_Plaza_Lobby_-_WikiConference_India_2026_-_Kochi_2026-09-03_02514.jpg') center / cover no-repeat"}}>
              </div>
              <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                Guide
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px", "lineHeight": "1.2"}}>
                CCTV storage: how many days of recording do you really need?
              </span>
              <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                Read more →
              </span>
            </Link>
            <Link href="/insights/structured-cabling-checklist" style={{"textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "14px"}} data-cat="project">
              <div role="img" aria-label="Article image" style={{"aspectRatio": "16 / 10", "borderRadius": "14px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Cisco_switch_stack_-_IMG_0691.jpg/960px-Cisco_switch_stack_-_IMG_0691.jpg') center / cover no-repeat"}}>
              </div>
              <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                Project
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px", "lineHeight": "1.2"}}>
                Project checklist: structured cabling for a new property
              </span>
              <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                Read more →
              </span>
            </Link>
            <Link href="/insights/firewall-vs-router" style={{"textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "14px"}} data-cat="guide">
              <div role="img" aria-label="Article image" style={{"aspectRatio": "16 / 10", "borderRadius": "14px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Comp_lab_cables_20171121_131906.jpg/960px-Comp_lab_cables_20171121_131906.jpg') center / cover no-repeat"}}>
              </div>
              <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                Guide
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px", "lineHeight": "1.2"}}>
                Firewall vs. router — why your business needs both
              </span>
              <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                Read more →
              </span>
            </Link>
            <Link href="/insights/wifi-7-hotels" style={{"textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "14px"}} data-cat="news">
              <div role="img" aria-label="Article image" style={{"aspectRatio": "16 / 10", "borderRadius": "14px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Fiber_optic_cable_installation_%28rubin-20170124-101126%29.jpg/960px-Fiber_optic_cable_installation_%28rubin-20170124-101126%29.jpg') center / cover no-repeat"}}>
              </div>
              <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                News
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px", "lineHeight": "1.2"}}>
                Wi-Fi 7 is here: should hotels upgrade now?
              </span>
              <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                Read more →
              </span>
            </Link>
            <Link href="/insights/cloud-pms-migration" style={{"textDecoration": "none", "color": "#FFFFFF", "display": "flex", "flexDirection": "column", "gap": "14px"}} data-cat="project">
              <div role="img" aria-label="Article image" style={{"aspectRatio": "16 / 10", "borderRadius": "14px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "background": "#13243B url('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/UPS_Power_Management_Module%2C_iDataPlex_racks_with_network_cabling_in_NERSC_data_center_%282%29.jpg/960px-UPS_Power_Management_Module%2C_iDataPlex_racks_with_network_cabling_in_NERSC_data_center_%282%29.jpg') center / cover no-repeat"}}>
              </div>
              <span style={{"fontSize": "12px", "fontWeight": "600", "letterSpacing": "0.12em", "textTransform": "uppercase", "background": "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "WebkitTextFillColor": "transparent"}}>
                Project
              </span>
              <span style={{"fontFamily": "'Space Grotesk', sans-serif", "fontWeight": "600", "fontSize": "22px", "lineHeight": "1.2"}}>
                Moving your PMS to the cloud without downtime
              </span>
              <span style={{"fontWeight": "600", "fontSize": "14px"}}>
                Read more →
              </span>
            </Link>
          </div>
        </div>
      </section>
      <ContactCta />
      <InsightsFilter />
    </>
  );
}
