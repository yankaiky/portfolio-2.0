"use client";

import { Input, Textarea } from "@/components";
import emailjs from "@emailjs/browser";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormEvent, useRef, useState } from "react";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactForm = () => {
  const t = useTranslations("contactForm");

  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  const formRef = useRef<HTMLFormElement>(null);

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

    return nextErrors;
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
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
      await emailjs.sendForm(
        "service_aod43ld",
        "template_5avcxqz",
        formRef.current,
        "ui-ePk4xUVZc_aCRt",
      );

      setStatus("success");
      formRef.current.reset();
    } catch (err: unknown) {
      console.error(err);
      setStatus("error");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="rounded-lg border border-border bg-surface p-6 sm:p-8">
      <form ref={formRef} onSubmit={sendEmail} noValidate className="space-y-5">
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
              autoComplete="name"
              placeholder={t("namePlaceholder")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              onChange={() => clearFieldError("name")}
              className="h-11 bg-background border-input focus-visible:ring-1 focus-visible:ring-ring"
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
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              onChange={() => clearFieldError("email")}
              className="h-11 bg-background border-input focus-visible:ring-1 focus-visible:ring-ring"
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
            placeholder={t("messagePlaceholder")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            onChange={() => clearFieldError("message")}
            className="bg-background border-input resize-y min-h-[128px] focus-visible:ring-1 focus-visible:ring-ring"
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

        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] px-6 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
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
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span>{t("sent")}</span>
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
    </div>
  );
};
