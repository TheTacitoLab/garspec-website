"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

/**
 * Early-access email capture.
 *
 * TODO — wire to your provider before launch. Options:
 *  - ConvertKit:  POST https://api.convertkit.com/v3/forms/{FORM_ID}/subscribe
 *                 body: { api_key, email }
 *  - Resend Audiences: call your own serverless function that hits
 *                 https://api.resend.com/audiences/{AUDIENCE_ID}/contacts
 *                 (never expose the Resend API key client-side)
 *  - Netlify Forms: add `data-netlify="true"` + a hidden form-name input,
 *                 and let Netlify intercept the POST (zero code, works with
 *                 this static export).
 *
 * Set SIGNUP_ENDPOINT to your endpoint; while it is empty the form simulates
 * success so the UX can be reviewed.
 */
const SIGNUP_ENDPOINT = "";

type Status = "idle" | "sending" | "done" | "error";

export default function EmailForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const confirmRef = useRef<HTMLParagraphElement>(null);

  // The submit button (or input) unmounts with the form on success; move
  // keyboard focus to the confirmation so it isn't dropped on <body>.
  useEffect(() => {
    if (status === "done") confirmRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      if (SIGNUP_ENDPOINT) {
        const res = await fetch(SIGNUP_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error(`Signup failed: ${res.status}`);
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      {status !== "done" && (
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="early-access-email" className="sr-only">
              Email address
            </label>
            <input
              id="early-access-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@studio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 w-full flex-1 rounded-full border border-white/15 bg-white px-6 text-base text-navy placeholder:text-mist/70"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="h-14 shrink-0 rounded-full bg-lime px-7 text-base font-semibold text-navy transition-colors hover:bg-lime-deep disabled:opacity-70"
            >
              {status === "sending" ? "Adding you…" : "Get early access"}
            </button>
          </div>
          {status === "error" && (
            <p role="alert" className="text-sm text-white/80">
              That didn&rsquo;t go through. Try again, or email hello@garspec.com.
            </p>
          )}
        </form>
      )}
      {/* Always-mounted live region: the text is set on success so screen
          readers reliably announce it (a freshly inserted node would not). */}
      <p
        role="status"
        aria-live="polite"
        tabIndex={-1}
        ref={confirmRef}
        className={
          status === "done"
            ? "rounded-2xl border border-lime/40 bg-white/5 px-6 py-5 text-center text-lg font-medium text-white"
            : "sr-only"
        }
      >
        {status === "done"
          ? "You're on the list. We'll email you when the doors open — founding rate included."
          : ""}
      </p>
    </div>
  );
}
