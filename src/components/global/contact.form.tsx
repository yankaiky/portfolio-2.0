"use client";

import { Input, Textarea } from "@/components";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import Script from "next/script";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  turnstile?: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          action?: string;
          size?: "normal" | "compact" | "flexible";
          theme?: "light" | "dark" | "auto";
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

export const ContactForm = () => {
  const t = useTranslations("contactForm");
  const { resolvedTheme } = useTheme();

  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "success" | "error" | "rate_limited"
  >("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const renderTurnstile = useCallback(() => {
    if (
      !TURNSTILE_SITE_KEY ||
      !turnstileContainerRef.current ||
      !window.turnstile
    ) {
      return;
    }

    if (turnstileWidgetIdRef.current) {
      window.turnstile.remove(turnstileWidgetIdRef.current);
      turnstileWidgetIdRef.current = null;
    }

    turnstileWidgetIdRef.current = window.turnstile.render(
      turnstileContainerRef.current,
      {
        sitekey: TURNSTILE_SITE_KEY,
        action: "contact",
        size: "flexible",
        theme: resolvedTheme === "light" ? "light" : "dark",
        callback: (token: string) => {
          setTurnstileToken(token);
          setErrors((prev) => ({ ...prev, turnstile: undefined }));
        },
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      },
    );
  }, [resolvedTheme]);

  useEffect(() => {
    if (turnstileReady) {
      renderTurnstile();
    }
    return () => {
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [turnstileReady, renderTurnstile]);

  const validate = (data: FormData): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2) {
      nextErrors.name = t("errors.nameRequired");
    }
    if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = t("errors.emailInvalid");
    }
    if (message.length < 10) {
      nextErrors.message = t("errors.messageRequired");
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      nextErrors.turnstile = t("errors.turnstileRequired");
    }

    return nextErrors;
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const resetTurnstile = () => {
    setTurnstileToken("");
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  };

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setPending(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? "").trim(),
          email: String(formData.get("email") ?? "").trim(),
          message: String(formData.get("message") ?? "").trim(),
          website: String(formData.get("website") ?? ""),
          turnstileToken,
        }),
      });

      if (response.status === 429) {
        setStatus("rate_limited");
        resetTurnstile();
        return;
      }

      if (!response.ok) {
        setStatus("error");
        resetTurnstile();
        return;
      }

      setStatus("success");
      formRef.current.reset();
      resetTurnstile();
    } catch {
      setStatus("error");
      resetTurnstile();
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setTurnstileReady(true)}
        />
      )}

      <form ref={formRef} onSubmit={sendEmail} noValidate className="space-y-5">
        {/* Honeypot anti-bot field (hidden from users and assistive tech) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-foreground"
            >
              {t("name")}
            </label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              maxLength={100}
              autoComplete="name"
              placeholder={t("namePlaceholder")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              onChange={() => clearFieldError("name")}
              className="h-11 bg-surface border-input focus-visible:ring-1 focus-visible:ring-ring"
              required
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="text-xs text-destructive"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-foreground"
            >
              {t("email")}
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              maxLength={160}
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              onChange={() => clearFieldError("email")}
              className="h-11 bg-surface border-input focus-visible:ring-1 focus-visible:ring-ring"
              required
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="text-xs text-destructive"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-foreground"
          >
            {t("message")}
          </label>
          <Textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={2000}
            placeholder={t("messagePlaceholder")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            onChange={() => clearFieldError("message")}
            className="bg-surface border-input resize-y min-h-[128px] focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.message}
            </p>
          )}
        </div>

        {TURNSTILE_SITE_KEY && (
          <div className="space-y-1.5 w-full overflow-hidden">
            <div ref={turnstileContainerRef} className="w-full" />
            {errors.turnstile && (
              <p role="alert" className="text-xs text-destructive">
                {errors.turnstile}
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm"
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{t("sending")}</span>
            </>
          ) : (
            <>
              <span>{t("send")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        {status === "success" && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground"
          >
            <CheckCircle2
              className="h-4 w-4 text-primary shrink-0"
              aria-hidden="true"
            />
            <span>{t("sent")}</span>
          </div>
        )}

        {status === "rate_limited" && (
          <div
            role="alert"
            aria-live="assertive"
            className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t("errorRateLimited")}</span>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            aria-live="assertive"
            className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t("errorGeneric")}</span>
          </div>
        )}
      </form>
    </>
  );
};
