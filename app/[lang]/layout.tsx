import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../site.css";
import "../cx.css";
import { LangProvider } from "@/components/LangContext";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getDict } from "@/data/i18n";
import { LANGS, OG_LOCALE, isLang } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import { CONSOLE_SIGNATURE_SCRIPT } from "@/lib/signature";
import InstallHint from "@/components/InstallHint";
import Analytics from "@/components/Analytics";
import JsonLd, { orgLd } from "@/lib/jsonld";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang);
  const origin = siteUrl();
  // Google Search Console HTML-tag verification; omitted when the variable is unset.
  const google = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  return {
    metadataBase: origin ? new URL(origin) : undefined,
    applicationName: t.site.name,
    title: { default: t.meta.home.title, template: `%s · ${t.site.name}` },
    description: t.meta.home.description,
    openGraph: { siteName: t.site.name, type: "website", locale: OG_LOCALE[lang] },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    verification: google || bing ? { google, other: bing ? { "msvalidate.01": bing } : undefined } : undefined,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#B5121B",
};

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const org = orgLd();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* Applies the saved colour palette before first paint (see lib/theme.ts). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body data-lang={lang}>
        <a className="skip-link" href="#main">
          {t.a11y.skip}
        </a>
        <SiteHeader lang={lang} t={t} />
        <main id="main" className="container page">
          <LangProvider lang={lang} strings={{ notFound: t.notFound, error: t.error }}>
            {children}
          </LangProvider>
        </main>
        <SiteFooter lang={lang} t={t} />
        {org ? <JsonLd data={org} /> : null}
        <InstallHint lang={lang} />
        {/* The maker's signature in the browser console (lib/signature.ts). */}
        <script dangerouslySetInnerHTML={{ __html: CONSOLE_SIGNATURE_SCRIPT }} />
        <Analytics />
      </body>
    </html>
  );
}
