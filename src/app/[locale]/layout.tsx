import { routing } from "@/i18n/routing";
import { Spinner } from "@/icons";
import { ThemeProvider } from "@/providers";
import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { FC, ReactNode, Suspense } from "react";
import "../globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPt = locale === "pt-br";

  const description = isPt
    ? "Yan Kaiky é Engenheiro Full Stack & Mobile especializado em aplicações web, SaaS, APIs escaláveis e apps em produção."
    : "Yan Kaiky is a Full Stack & Mobile Engineer building production web applications, SaaS platforms, APIs, and mobile apps.";

  return {
    title: {
      default: "Yan Kaiky - Full Stack & Mobile Engineer",
      template: "%s | Yan Kaiky",
    },
    description,
    creator: "Yan Kaiky",
    publisher: "Yan Kaiky",
    keywords: [
      "Yan Kaiky",
      "Full Stack Engineer",
      "Mobile Engineer",
      "Desenvolvedor Full Stack",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "TypeScript",
      "Flutter",
      "React Native",
      "SaaS",
    ],
    authors: [
      {
        name: "Yan Kaiky",
        url: "https://yankaiky.com.br",
      },
    ],
    metadataBase: new URL("https://yankaiky.com.br"),
    alternates: {
      canonical: "https://yankaiky.com.br",
      languages: {
        "pt-br": "/pt-br",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale,
      url: "https://yankaiky.com.br",
      siteName: "Yan Kaiky",
      title: "Yan Kaiky - Full Stack & Mobile Engineer",
      description,
      images: [
        {
          url: "/og-image.png",
          width: 800,
          height: 600,
          alt: "Yan Kaiky - Full Stack & Mobile Engineer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Yan Kaiky - Full Stack & Mobile Engineer",
      description,
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

type IRootLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

const RootLayout: FC<IRootLayoutProps> = async ({ children, params }) => {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return (
    <html
      lang={locale}
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense
            fallback={
              <div className="flex h-screen w-screen items-center justify-center bg-background">
                <Spinner />
              </div>
            }
          >
            <NextIntlClientProvider messages={messages} locale={locale}>
              <a href="#main-content" className="skip-link">
                {messages.a11y.skipToContent}
              </a>
              {children}
            </NextIntlClientProvider>
          </Suspense>
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN && (
          <Script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({
              token: process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN,
            })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default RootLayout;
