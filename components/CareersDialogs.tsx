"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

const EMAIL = "info@magnifyinggroup.com";
const GRAD_PRIMARY = "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)";
const CV_SUBJECT = "CV submission — General application";
const CV_BODY =
  "Hello Magnifying Group team,\n\nPlease find my CV attached.\n\nName:\nPhone:\nRole I am interested in:\nYears of experience:\nCurrent city:\n\nThank you.";

const input: CSSProperties = { width: "100%", boxSizing: "border-box", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px", padding: "12px 14px", font: "inherit", fontSize: "15px", color: "#FFFFFF", background: "#0B192C", minHeight: "46px" };
const label: CSSProperties = { display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: 600, color: "#FFFFFF" };
const dialogStyle: CSSProperties = { border: 0, borderRadius: "18px", padding: 0, boxShadow: "0 30px 80px rgba(7,19,31,0.35)", color: "#FFFFFF", fontFamily: "'Space Grotesk', system-ui, sans-serif" };
const headBar: CSSProperties = { background: "#08111F", color: "#FFFFFF", padding: "22px 26px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" };
const closeBtn: CSSProperties = { background: "transparent", border: "1px solid #3C5A78", color: "#FFFFFF", borderRadius: "8px", width: "44px", height: "44px", fontSize: "22px", lineHeight: 1, cursor: "pointer" };
const option: CSSProperties = { display: "flex", alignItems: "center", gap: "14px", width: "100%", boxSizing: "border-box", textAlign: "left", background: "#0B192C", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "12px", padding: "14px 16px", minHeight: "56px", font: "inherit", fontWeight: 600, fontSize: "16px", color: "#FFFFFF", textDecoration: "none", cursor: "pointer" };
const icon = (bg: string, fg: string): CSSProperties => ({ flex: "none", width: "36px", height: "36px", borderRadius: "10px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "15px", background: bg, color: fg });
const Star = () => <span style={{ color: "#FA5674" }}> *</span>;

type Mail = { subject: string; body: string; note: string };

export default function CareersDialogs() {
  const applyRef = useRef<HTMLDialogElement>(null);
  const chooserRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [mail, setMail] = useState<Mail | null>(null);
  const [copied, setCopied] = useState(false);

  const openChooser = (m: Mail) => {
    setMail(m);
    setCopied(false);
    chooserRef.current?.showModal();
  };

  // Hook up the server-rendered "Apply" buttons and the "Email your CV" link.
  useEffect(() => {
    const applyButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-apply]"));
    setRoles(applyButtons.map((b) => b.dataset.apply || ""));
    const onApply = (e: Event) => {
      const r = (e.currentTarget as HTMLElement).dataset.apply || "";
      formRef.current?.reset();
      setError("");
      setRole(r);
      applyRef.current?.showModal();
    };
    applyButtons.forEach((b) => b.addEventListener("click", onApply));
    const cv = document.getElementById("cv-email");
    const onCv = (e: Event) => {
      e.preventDefault();
      openChooser({ subject: CV_SUBJECT, body: CV_BODY, note: "Attach your CV to the email before you press Send." });
    };
    cv?.addEventListener("click", onCv);
    return () => {
      applyButtons.forEach((b) => b.removeEventListener("click", onApply));
      cv?.removeEventListener("click", onCv);
    };
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const bad = form.querySelector<HTMLInputElement>(":invalid");
      setError(
        "Please complete all required fields" +
          (bad?.type === "email" ? " and enter a valid email address." : bad?.type === "checkbox" ? " and tick the consent box." : "."),
      );
      bad?.focus();
      return;
    }
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) || "").trim();
    const body = [
      `Position: ${v("role")}`,
      `Full name: ${v("fullname")}`,
      `Email: ${v("email")}`,
      `Phone: ${v("phone")}`,
      `Current city: ${v("city") || "-"}`,
      `Experience: ${v("experience")}`,
      `Current / last company: ${v("company") || "-"}`,
      `Notice period: ${v("notice") || "-"}`,
      `CV link: ${v("cv") || "Attached to this email"}`,
      "",
      "Message:",
      v("message") || "-",
      "",
      "(Submitted from the Careers page — magnifyinggroup.com)",
    ].join("\n");
    applyRef.current?.close();
    openChooser({ subject: `Job application: ${v("role")} — ${v("fullname")}`, body, note: "Attach your CV to the email before you press Send." });
  };

  const enc = encodeURIComponent;
  const gmail = mail ? `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(EMAIL)}&su=${enc(mail.subject)}&body=${enc(mail.body)}` : "#";
  const outlook = mail ? `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(EMAIL)}&subject=${enc(mail.subject)}&body=${enc(mail.body)}` : "#";
  const mailto = mail ? `mailto:${EMAIL}?subject=${enc(mail.subject)}&body=${enc(mail.body)}` : "#";
  const closeChooserSoon = () => setTimeout(() => chooserRef.current?.close(), 300);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* ---------------- application form ---------------- */}
      <dialog ref={applyRef} className="mg-sheet" aria-labelledby="apply-title" style={{ ...dialogStyle, width: "min(720px, calc(100vw - 32px))", maxHeight: "calc(100vh - 32px)" }}
        onClick={(e) => e.target === applyRef.current && applyRef.current?.close()}>
        <form ref={formRef} noValidate onSubmit={submit} style={{ display: "flex", flexDirection: "column", margin: 0 }}>
          <div style={headBar}>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5CB0E9" }}>Job application</span>
              <h2 id="apply-title" style={{ margin: 0, fontSize: "26px", letterSpacing: "-0.02em" }}>Apply for {role || "a role"}</h2>
            </div>
            <button type="button" aria-label="Close" style={closeBtn} onClick={() => applyRef.current?.close()}>×</button>
          </div>

          <div style={{ padding: "24px 26px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "16px" }}>
            <label style={label}><span>Full name<Star /></span><input name="fullname" required placeholder="Your full name" style={input} /></label>
            <label style={label}><span>Email<Star /></span><input name="email" type="email" required placeholder="you@example.com" style={input} /></label>
            <label style={label}><span>Phone<Star /></span><input name="phone" type="tel" required pattern="[0-9+()\-\s]{8,}" placeholder="+91 98765 43210" style={input} /></label>
            <label style={label}>Current city<input name="city" placeholder="e.g. Kota" style={input} /></label>
            <label style={label}><span>Position<Star /></span>
              <select name="role" required value={role} onChange={(e) => setRole(e.target.value)} style={input}>
                {roles.map((r) => <option key={r}>{r}</option>)}
                <option>Other / general application</option>
              </select>
            </label>
            <label style={label}><span>Experience<Star /></span>
              <select name="experience" required defaultValue="" style={input}>
                <option value="">Select…</option>
                {["Fresher", "Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"].map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label style={label}>Current / last company<input name="company" placeholder="Optional" style={input} /></label>
            <label style={label}>Notice period
              <select name="notice" defaultValue="" style={input}>
                <option value="">Select…</option>
                {["Immediate", "15 days", "30 days", "60 days", "90 days"].map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>Link to your CV (Google Drive, Dropbox, LinkedIn)<input name="cv" type="url" placeholder="https://" style={input} /></label>
            <label style={{ ...label, gridColumn: "1 / -1" }}>Why do you want to join us?<textarea name="message" rows={4} placeholder="A few lines about your skills and experience" style={{ ...input, resize: "vertical" }} /></label>
            <label style={{ gridColumn: "1 / -1", display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#C5C8CD" }}>
              <input type="checkbox" name="consent" required style={{ width: "18px", height: "18px", marginTop: "2px", flex: "none" }} />
              <span>I agree that Magnifying Group may store and use these details to assess my application.<Star /></span>
            </label>
            {error && <p role="alert" style={{ gridColumn: "1 / -1", margin: 0, color: "#FA5674", fontSize: "14px", fontWeight: 600 }}>{error}</p>}
          </div>

          <div style={{ padding: "18px 26px 24px", display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "flex-end", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <button type="button" onClick={() => applyRef.current?.close()} style={{ background: "transparent", border: "1.5px solid rgba(255,255,255,0.3)", color: "#FFFFFF", font: "inherit", fontWeight: 600, padding: "12px 22px", borderRadius: "12px", minHeight: "44px", cursor: "pointer" }}>Cancel</button>
            <button type="submit" className="mg-px" style={{ background: GRAD_PRIMARY, border: 0, color: "#FFFFFF", font: "inherit", fontWeight: 600, padding: "12px 24px", borderRadius: "12px", minHeight: "44px", cursor: "pointer" }}>Submit application</button>
          </div>
        </form>
      </dialog>

      {/* ---------------- "how would you like to send it?" ---------------- */}
      <dialog ref={chooserRef} className="mg-sheet" aria-labelledby="mail-chooser-title" style={{ ...dialogStyle, width: "min(460px, calc(100vw - 32px))" }}
        onClick={(e) => e.target === chooserRef.current && chooserRef.current?.close()}>
        <div style={headBar}>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#5CB0E9" }}>Send to {EMAIL}</span>
            <h2 id="mail-chooser-title" style={{ margin: 0, fontSize: "22px" }}>How would you like to send it?</h2>
          </div>
          <button type="button" aria-label="Close" style={closeBtn} onClick={() => chooserRef.current?.close()}>×</button>
        </div>
        <div className="mg-px" style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {mail?.note && <p style={{ margin: "0 0 4px", color: "#C5C8CD", fontSize: "14px" }}>{mail.note}</p>}
          <a href={gmail} target="_blank" rel="noopener noreferrer" onClick={closeChooserSoon} style={option}>
            <span style={icon("#FCE8E6", "#C5221F")}>G</span>Gmail<span style={{ marginLeft: "auto", color: "#9AA3AE", fontWeight: 500, fontSize: "13px" }}>opens in browser</span>
          </a>
          <a href={outlook} target="_blank" rel="noopener noreferrer" onClick={closeChooserSoon} style={option}>
            <span style={icon("#E3F0FB", "#0F6CBD")}>O</span>Outlook / Hotmail<span style={{ marginLeft: "auto", color: "#9AA3AE", fontWeight: 500, fontSize: "13px" }}>opens in browser</span>
          </a>
          <a href={mailto} onClick={closeChooserSoon} style={option}>
            <span style={icon("#FFF1DE", "#9A4A0C")}>@</span>Default email app
          </a>
          <button type="button" onClick={copy} style={option}>
            <span style={icon("#E6E2D8", "#0B192C")}>⧉</span>{copied ? `Copied: ${EMAIL}` : "Copy email address"}
          </button>
        </div>
      </dialog>
    </>
  );
}
