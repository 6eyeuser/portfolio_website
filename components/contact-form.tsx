"use client";

import { useEffect, useRef, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type ApiResponse = {
  ok?: boolean;
  error?: string;
  fields?: Record<string, string>;
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: { sitekey: string; callback: (token: string) => void },
      ) => string;
    };
  }
}

const errorMessages: Record<string, string> = {
  invalid_input: "Please check the highlighted fields.",
  rate_limited: "Too many messages from this address. Try again a little later.",
  bot_check_failed: "The bot check did not pass. Reload the page and try again.",
  delivery_failed: "The message could not be sent. Please use the direct email instead.",
  email_not_configured: "Email delivery is not configured on this deployment yet.",
  forbidden: "This request was blocked.",
};

const inputClass =
  "mt-2 w-full border border-line bg-transparent px-3 py-2 text-sm text-ink placeholder:text-muted/60 transition-colors duration-200 focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const tokenRef = useRef("");
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey) return;
    const target: HTMLElement | null = widgetRef.current;
    if (!target) return;
    const container: HTMLElement = target;

    let cancelled = false;

    function renderWidget() {
      if (cancelled || !window.turnstile) return;
      window.turnstile.render(container, {
        sitekey: siteKey as string,
        callback: (token) => {
          tokenRef.current = token;
        },
      });
    }

    const existing = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
    if (existing) {
      if (window.turnstile) renderWidget();
      else existing.addEventListener("load", renderWidget);
      return () => {
        cancelled = true;
        existing.removeEventListener("load", renderWidget);
      };
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.dataset.turnstile = "true";
    script.addEventListener("load", renderWidget);
    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener("load", renderWidget);
    };
  }, [siteKey]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
          turnstileToken: tokenRef.current || undefined,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as ApiResponse;

      if (response.ok && payload.ok) {
        setStatus("success");
        setMessage("Message sent. Thank you — I will get back to you.");
        form.reset();
        tokenRef.current = "";
        return;
      }

      setStatus("error");
      setFieldErrors(payload.fields ?? {});
      setMessage(
        errorMessages[payload.error ?? ""] ?? "Something went wrong. Please try again.",
      );
    } catch {
      setStatus("error");
      setMessage("Network error. Check your connection and try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-xl">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            className={inputClass}
          />
          {fieldErrors.name ? (
            <p id="name-error" className="mt-2 text-xs text-accent">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-xs font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={inputClass}
          />
          {fieldErrors.email ? (
            <p id="email-error" className="mt-2 text-xs text-accent">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="text-xs font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          minLength={20}
          maxLength={2000}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "message-error message-hint" : "message-hint"
          }
          className={`${inputClass} resize-y`}
        />
        {fieldErrors.message ? (
          <p id="message-error" className="mt-2 text-xs text-accent">
            {fieldErrors.message}
          </p>
        ) : null}
        <p id="message-hint" className="mt-2 font-mono text-[0.6875rem] text-muted">
          20–2000 characters
        </p>
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {siteKey ? <div ref={widgetRef} className="mt-6" /> : null}

      <div className="mt-8 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center border border-ink bg-ink px-4 py-2 text-sm text-page transition-colors duration-200 hover:border-accent hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>

        <p
          role="status"
          aria-live="polite"
          className={`max-w-sm text-xs ${status === "error" ? "text-accent" : "text-muted"}`}
        >
          {message}
        </p>
      </div>
    </form>
  );
}
