import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { submitContactEnquiry } from "@/lib/server-fns";
import { contactCopy } from "@/lib/site-config";

const EMPTY = { name: "", email: "", company: "", subject: "", message: "", website: "" };

const inputClass =
  "mt-1.5 w-full rounded-lg border border-brand-line bg-white px-3.5 py-2.5 text-[13.5px] text-brand-ink placeholder:text-brand-muted/60 transition-colors focus:border-brand-green focus:outline-none";

function Field({ label, name, type = "text", value, onChange, required, placeholder, autoComplete, maxLength }) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium text-brand-navy">
        {label}
        {required && <span aria-hidden="true" className="text-brand-red"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        autoComplete={autoComplete}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={inputClass}
      />
    </label>
  );
}

export default function ContactForm() {
  const submit = useServerFn(submitContactEnquiry);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  // Guards against double submission even before React re-renders the disabled button.
  const inFlight = useRef(false);

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    setError("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Please add your name and email address.");
      return;
    }
    if (form.message.trim().length < 10) {
      setError("Please describe your enquiry in at least 10 characters.");
      return;
    }

    inFlight.current = true;
    setStatus("sending");
    try {
      await submit({ data: form });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Your enquiry could not be sent. Please try again later.");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-xl border border-brand-line bg-white p-8 text-center">
        <span aria-hidden="true" className="inline-grid h-12 w-12 place-items-center rounded-full bg-brand-greenSoft text-brand-green">
          <CheckCircle2 size={22} />
        </span>
        <h2 className="mt-5 text-[17px] font-semibold text-brand-navy">{contactCopy.formSuccess}</h2>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setStatus("idle");
          }}
          className="mt-6 inline-flex items-center justify-center rounded-lg border border-brand-line px-5 py-2.5 text-[13px] font-medium text-brand-navy transition-colors hover:border-brand-green/40"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Contact enquiry"
      noValidate
      className="rounded-xl border border-brand-line bg-white p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" name="name" value={form.name} onChange={update("name")} required autoComplete="name" maxLength={120} />
        <Field
          label="Email address"
          name="email"
          type="email"
          value={form.email}
          onChange={update("email")}
          required
          autoComplete="email"
          maxLength={200}
        />
        <Field
          label="Organisation (optional)"
          name="company"
          value={form.company}
          onChange={update("company")}
          autoComplete="organization"
          maxLength={160}
        />
        <Field
          label="Subject (optional)"
          name="subject"
          value={form.subject}
          onChange={update("subject")}
          maxLength={200}
        />
      </div>

      <label className="mt-4 block">
        <span className="text-[12px] font-medium text-brand-navy">
          Message<span aria-hidden="true" className="text-brand-red"> *</span>
        </span>
        <textarea
          name="message"
          value={form.message}
          onChange={update("message")}
          required
          rows={5}
          maxLength={4000}
          className={`${inputClass} resize-y`}
        />
      </label>

      <p className="mt-4 text-[12px] leading-relaxed text-brand-muted">
        {contactCopy.formPrivacyNote} Read our{" "}
        <Link to="/privacy-policy" className="text-brand-green underline-offset-2 hover:underline">
          privacy policy
        </Link>
        .
      </p>

      <input
        type="text"
        name="website"
        value={form.website}
        onChange={update("website")}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {error && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-brand-red/25 bg-brand-red/[0.04] px-3.5 py-3">
          <AlertCircle size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-red" />
          <p className="text-[12.5px] leading-relaxed text-brand-red">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-navy px-6 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-brand-navyDeep disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" && <Loader2 size={15} aria-hidden="true" className="animate-spin" />}
        {status === "sending" ? "Sending" : "Send enquiry"}
      </button>
    </form>
  );
}