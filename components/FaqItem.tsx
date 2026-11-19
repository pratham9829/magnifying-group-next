"use client";

import { useState } from "react";

export default function FaqItem({ question, answer, defaultOpen = false }: { question: string; answer: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        className="mg-faq-q"
        onClick={() => setOpen((o) => !o)}
        style={{ width: "100%", background: "transparent", border: 0, padding: "24px 0", minHeight: "44px", display: "flex", gap: "20px", justifyContent: "space-between", alignItems: "center", textAlign: "left", cursor: "pointer", color: "#FFFFFF", font: "inherit" }}
      >
        <span style={{ fontWeight: 600, fontSize: "20px", lineHeight: 1.3 }}>{question}</span>
        <span
          aria-hidden="true"
          style={{ flex: "0 0 auto", width: "36px", height: "36px", borderRadius: "999px", background: open ? "linear-gradient(270deg, #5CB0E9 0%, #3D72FC 100%)" : "#13243B", color: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: 500 }}
        >
          {open ? "−" : "+"}
        </span>
      </button>
      {open && <p className="mg-faq-a" style={{ margin: 0, padding: "0 clamp(31px, 4.52vw, 56px) 26px 0", color: "#C5C8CD", fontSize: "16px" }}>{answer}</p>}
    </>
  );
}
