import Link from "next/link";

/** Fixed bottom bar on phones: one tap to call, one tap to request a quote. Hidden on wider screens via CSS. */
export default function MobileActionBar() {
  return (
    <div className="mg-action-bar" role="region" aria-label="Quick contact">
      <a href="tel:+919252252525" className="mg-action-call">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />
        </svg>
        Call
      </a>
      <Link href="/contact" className="mg-action-quote">Get a free quote</Link>
    </div>
  );
}
