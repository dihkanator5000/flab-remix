import { useState } from "react";
import type { FormEvent } from "react";
import { siteInfo, budgetOptions, quoteServiceOptions } from "../data/content";
import { Icon } from "./Icon";

interface FormState { name: string; email: string; service: string; budget: string; message: string; }
type FormErrors = Partial<Record<keyof FormState, string>>;
const EMPTY: FormState = { name: "", email: "", service: "", budget: "", message: "" };

export function QuoteForm({ presetService = "" }: { presetService?: string }) {
  const [form, setForm] = useState<FormState>({ ...EMPTY, service: presetService });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const [mailto, setMailto] = useState("");
  const [copied, setCopied] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (form.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "A valid email is required.";
    if (form.message.trim().length < 10) e.message = "Tell us a little more — at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildMailto = (): string => {
    const subject = "Quote request — " + (form.service || "The F Lab") + " — " + form.name;
    const body = [
      "Name: " + form.name,
      "Email: " + form.email,
      "Service: " + (form.service || "—"),
      "Budget: " + (form.budget || "—"),
      "",
      form.message,
    ].join("\n");
    return "mailto:" + siteInfo.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    const link = buildMailto();
    setMailto(link);
    setSent(true);
    // Trigger the registered mail handler without navigating the app tab away.
    const anchor = document.createElement("a");
    anchor.href = link;
    anchor.rel = "noopener";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const copyMessage = async () => {
    const text = decodeURIComponent(mailto.split("body=")[1] || "");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (sent) {
    return (
      <div className="form-success">
        <div className="form-success-mark"><Icon name="check" size={26} /></div>
        <h3>Your email is ready</h3>
        <p>
          Your email app should have opened with a pre-filled message to <strong>{siteInfo.email}</strong>.
          If nothing happened, copy the message below and send it manually. This remix never stores or sends your data itself.
        </p>
        <div className="mailto-box">{decodeURIComponent(mailto.split("body=")[1] || "")}</div>
        <div className="form-actions">
          <button type="button" className="btn btn--primary" onClick={copyMessage}>
            {copied ? <><Icon name="check" size={14} /> Copied</> : <><Icon name="copy" size={14} /> Copy message</>}
          </button>
          <a className="btn btn--outline" href={mailto}>Open email app</a>
          <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>Edit message</button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit}>
      <div className="field-row">
        <div className={"field" + (errors.name ? " has-error" : "")}>
          <label htmlFor="qf-name">Your name *</label>
          <input id="qf-name" type="text" autoComplete="name" placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className={"field" + (errors.email ? " has-error" : "")}>
          <label htmlFor="qf-email">Your email *</label>
          <input id="qf-email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="qf-service">Service</label>
          <select id="qf-service" value={form.service} onChange={(e) => update("service", e.target.value)}>
            <option value="">Select a service…</option>
            {quoteServiceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="qf-budget">Budget</label>
          <select id="qf-budget" value={form.budget} onChange={(e) => update("budget", e.target.value)}>
            <option value="">Budget</option>
            {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
      </div>

      <div className={"field" + (errors.message ? " has-error" : "")}>
        <label htmlFor="qf-message">Message *</label>
        <textarea id="qf-message" placeholder="Tell us about your date, venue, city and dream…" value={form.message} onChange={(e) => update("message", e.target.value)} />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>

      <p className="form-privacy">
        Required fields are marked *. Submitting opens your own email app — nothing is uploaded to this demo site.
      </p>
      <button type="submit" className="btn btn--primary btn--block">
        Send via email <Icon name="arrow-right" size={14} />
      </button>
    </form>
  );
}
