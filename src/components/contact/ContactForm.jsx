import { useState } from "react";
import { FiCheckCircle, FiAlertCircle, FiLoader, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { profile } from "@/data/profile";

const EMPTY = { name: "", email: "", subject: "", message: "" };

/**
 * Contact form → WhatsApp. On submit the fields are validated, then
 * WhatsApp opens (app on mobile, WhatsApp Web on desktop) with the whole
 * message pre-filled and addressed to Arun's number — the visitor just
 * presses Send. No backend or third-party form service involved.
 */
export default function ContactForm() {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [link, setLink] = useState("");

  function validate() {
    const e = {};
    if (!fields.name.trim()) e.name = "Please enter your name.";
    if (!fields.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = "Enter a valid email address.";
    if (!fields.subject.trim()) e.subject = "Please add a subject.";
    if (!fields.message.trim()) e.message = "Please write a message.";
    else if (fields.message.trim().length < 10) e.message = "A little more detail, please (10+ characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onChange(e) {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (status === "loading") return;
    if (!validate()) return;

    const url = buildWhatsAppLink({
      name: fields.name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
    });
    setLink(url);
    setStatus("loading");

    // Open inside the click/submit gesture so popup blockers allow it.
    // If the new tab is blocked, fall back to navigating this tab.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;

    setTimeout(() => setStatus("success"), 700);
  }

  const inputBase =
    "w-full rounded-xl border bg-transparent px-4 py-3 text-[var(--color-cream)] placeholder:text-current/35 outline-none transition-colors focus:border-[var(--color-accent)]";

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 p-2">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">
          <FiCheckCircle className="text-2xl" />
        </span>
        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">WhatsApp opened with your message.</h3>
        <p className="text-current/65">
          Your message is ready in a chat with {profile.phone} — just press <strong className="text-current">Send</strong> in WhatsApp and it will reach me directly.
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-4">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-deep)]"
          >
            <FaWhatsapp className="text-base" /> Didn't open? Open WhatsApp <FiArrowUpRight />
          </a>
          <button onClick={() => setStatus("idle")} className="text-sm font-medium text-current/70 hover:text-[var(--color-accent)]">
            Edit message
          </button>
          <button onClick={() => { setFields(EMPTY); setStatus("idle"); }} className="text-sm font-medium text-current/70 hover:text-[var(--color-accent)]">
            New message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow mb-2 block text-current/50">Name</label>
          <input id="name" name="name" autoComplete="name" value={fields.name} onChange={onChange} placeholder="Your name"
            className={`${inputBase} ${errors.name ? "border-red-400/70" : "border-[var(--line-on-ink)]"}`} />
          {errors.name && <span className="mt-1 flex items-center gap-1 text-xs text-red-400"><FiAlertCircle /> {errors.name}</span>}
        </div>
        <div>
          <label htmlFor="email" className="eyebrow mb-2 block text-current/50">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={fields.email} onChange={onChange} placeholder="you@email.com"
            className={`${inputBase} ${errors.email ? "border-red-400/70" : "border-[var(--line-on-ink)]"}`} />
          {errors.email && <span className="mt-1 flex items-center gap-1 text-xs text-red-400"><FiAlertCircle /> {errors.email}</span>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="eyebrow mb-2 block text-current/50">Subject</label>
        <input id="subject" name="subject" value={fields.subject} onChange={onChange} placeholder="What's this about?"
          className={`${inputBase} ${errors.subject ? "border-red-400/70" : "border-[var(--line-on-ink)]"}`} />
        {errors.subject && <span className="mt-1 flex items-center gap-1 text-xs text-red-400"><FiAlertCircle /> {errors.subject}</span>}
      </div>

      <div>
        <label htmlFor="message" className="eyebrow mb-2 block text-current/50">Message</label>
        <textarea id="message" name="message" rows={5} value={fields.message} onChange={onChange} placeholder="Tell me about the project or opportunity…"
          className={`${inputBase} resize-none ${errors.message ? "border-red-400/70" : "border-[var(--line-on-ink)]"}`} />
        {errors.message && <span className="mt-1 flex items-center gap-1 text-xs text-red-400"><FiAlertCircle /> {errors.message}</span>}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          disabled={status === "loading"}
          data-cursor="link"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3.5 font-medium text-white transition-colors hover:bg-[var(--color-accent-deep)] disabled:opacity-70 sm:w-max"
        >
          {status === "loading" ? (<><FiLoader className="animate-spin" /> Opening WhatsApp…</>) : (<><FaWhatsapp className="text-lg" /> Send Message on WhatsApp</>)}
        </button>
        <p className="text-xs text-current/45">Opens WhatsApp with your message ready to send to {profile.phone}.</p>
      </div>
    </form>
  );
}
