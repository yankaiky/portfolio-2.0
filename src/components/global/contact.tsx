"use client";

import { ContactForm, SocialMedias } from "@/components";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const DIRECT_EMAIL = "yankaikys@gmail.com";
const WHATSAPP_URL =
  "https://wa.me/5547999556723?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

export const Contact = () => {
  const t = useTranslations("contact");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${DIRECT_EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28 bg-secondary/20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left info & direct channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="section-eyebrow">{t("eyebrow")}</p>
              <h2 id="contact-heading" className="section-heading">
                {t("title")}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t("subtitle")}
              </p>
            </div>

            <div className="space-y-3 rounded-lg border border-border bg-surface p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {t("directChannels")}
              </p>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center justify-between gap-3 w-full min-h-[44px] rounded-md border border-border bg-background px-3.5 py-2 text-left text-sm font-mono text-foreground hover:border-foreground/30 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    <span className="truncate">{DIRECT_EMAIL}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span className="text-primary">{t("emailCopied")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only sm:not-sr-only">{t("copyEmail")}</span>
                      </>
                    )}
                  </span>
                </button>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 w-full min-h-[44px] rounded-md border border-border bg-background px-3.5 py-2 text-sm font-medium text-foreground hover:border-foreground/30 transition-colors"
                >
                  <span>{t("whatsappCta")}</span>
                  <ArrowUpRight className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="pt-1 font-mono text-xs text-muted-foreground">
                {t("responseTime")}
              </p>
            </div>

            <SocialMedias />
          </div>

          {/* Right form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};
