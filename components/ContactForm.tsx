"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const field =
  "w-full rounded-lg border border-line/30 bg-bg/60 px-4 py-3 text-[15px] text-white placeholder:text-muted/60 focus:border-pink focus:outline-none";

/**
 * Lightweight contact form. With a configured support email it opens the
 * visitor's email app with the message pre-filled (no backend needed).
 */
export function ContactForm({ email }: { email: string | null }) {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !from || message.length < 10) {
      setError("Please fill in every field (message at least 10 characters).");
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`Y888 support request from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-3 p-5 sm:p-6" noValidate>
      <h2 className="text-xl font-bold">Send Message</h2>
      <label className="block">
        <span className="sr-only">Your name</span>
        <input name="name" type="text" required autoComplete="name" placeholder="Your Name" className={field} />
      </label>
      <label className="block">
        <span className="sr-only">Your email</span>
        <input name="email" type="email" required autoComplete="email" placeholder="Your Email" className={field} />
      </label>
      <label className="block">
        <span className="sr-only">Your message</span>
        <textarea name="message" required rows={5} placeholder="Your Message" className={`${field} resize-y`} />
      </label>
      {error && (
        <p role="alert" className="text-sm text-pink">
          {error}
        </p>
      )}
      <button type="submit" disabled={!email} aria-disabled={!email} className="btn btn-primary w-full">
        Send Message <ArrowRight className="size-4" aria-hidden />
      </button>
      {!email && <p className="text-center text-xs text-muted/80">The form will be enabled once our support email is published.</p>}
    </form>
  );
}
