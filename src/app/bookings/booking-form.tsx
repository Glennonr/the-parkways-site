"use client";

import { useRef, useState, type FormEvent } from "react";
import { bookingEmail } from "@/common/data/band";

export default function BookingForm() {
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    submitting.current = true;
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(30_000),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) {
        setError(typeof result?.message === "string" ? result.message : "Your inquiry couldn’t be sent.");
        return;
      }
      form.reset();
      setSent(true);
    } catch {
      setError("We couldn’t confirm whether your inquiry was sent.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="poster-panel p-5 md:p-7">
        <div role="status">
          <h2 className="poster-title">Message sent</h2>
          <p className="poster-copy mt-2">Thanks. We’ll get back to you by email.</p>
        </div>
        <button type="button" className="poster-button" onClick={() => setSent(false)}>Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} aria-busy={busy}>
      <fieldset disabled={busy}>
        <legend className="poster-title mb-4">Booking inquiry</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1">Name
            <input className="poster-field" name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label className="grid gap-1">Email
            <input className="poster-field" name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label className="grid gap-1">Phone (optional)
            <input className="poster-field" name="phone" type="tel" autoComplete="tel" maxLength={50} />
          </label>
          <label className="grid gap-1">Venue (optional)
            <input className="poster-field" name="venue" maxLength={200} />
          </label>
          <label className="grid gap-1">Date (optional)
            <input className="poster-field" name="date" type="date" />
          </label>
          <label className="grid gap-1 sm:col-span-2">Message
            <textarea className="poster-field" name="message" rows={5} maxLength={3000} required />
          </label>
        </div>
        {error && (
          <p role="alert" className="poster-copy mt-4 border border-[#973528]/50 bg-[#f7e0d4] p-3 text-[#722c24]">
            {error} You can also <a href={`mailto:${bookingEmail}`} className="poster-link">email the band directly</a>.
          </p>
        )}
        <button type="submit" className="poster-button poster-button-yellow mt-4">{busy ? "Sending…" : "Send booking inquiry"}</button>
      </fieldset>
    </form>
  );
}
