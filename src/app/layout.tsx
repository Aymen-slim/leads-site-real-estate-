import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import localFont from "next/font/local";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { AdminPreviewBar } from "@/components/AdminPreviewBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Tracker } from "@/components/Tracker";
import { CookieBanner } from "@/components/CookieBanner";
import { isFunnelVariant, isLandingVariant } from "@/lib/ab";
import { Language } from "@/data/translations";
import {
  GA_MEASUREMENT_ID,
  GOOGLE_ADS_GTM_ID,
  GOOGLE_ADS_ID,
  GTM_TAG_ID,
  getGoogleTagScriptSrc,
} from "@/lib/ga";

const albertSans = localFont({
  src: "../fonts/AlbertSans-latin.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = localFont({
  src: "../fonts/SourceSerif4-latin.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-serif",
  display: "swap",
});

const bricolage = localFont({
  src: "../fonts/BricolageGrotesque-latin.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

const manrope = localFont({
  src: "../fonts/Manrope-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-modern-sans",
  display: "swap",
});

import {
  buildSiteJsonLd,
  DEFAULT_OG_IMAGES,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hva er boligen verdt? Gratis verdivurdering | VurderBoligen",
    template: "%s",
  },
  description:
    "Sjekk kvadratmeterpriser i 21 kommuner, beregn hva du sitter igjen med etter salg og be om gratis verdivurdering fra en lokal megler.",
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "verdivurdering bolig",
    "boligkalkulator norge",
    "pris per m2",
    "selge bolig kalkulator",
    "meglerkostnad kalkulator",
    "gevinstskatt bolig",
    "eiendomsskatt kalkulator",
  ],
  openGraph: {
    type: "website",
    locale: "nb_NO",
    url: SITE_URL,
    siteName: "VurderBoligen",
    title: "Hva er boligen verdt? Gratis verdivurdering | VurderBoligen",
    description:
      "Gratis norske boligkalkulatorer og direkte kobling til lokale eiendomsmeglere for beste salgspris.",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hva er boligen verdt? Gratis verdivurdering | VurderBoligen",
    description:
      "15 gratis norske boligkalkulatorer og gratis lokal verdivurdering i Norge.",
    images: [OG_IMAGE_URL],
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const hdrs = await headers();
  const cks = await cookies();

  const rawLang = cks.get("kr_lang")?.value;
  // Default to Norwegian Bokmål so Google.no crawlers and first-time Norwegian visitors get native Norwegian SEO content.
  const initialLang: Language = rawLang === "en" ? "en" : "no";

  const hLanding = hdrs.get("x-kr-landing");
  const hFunnel = hdrs.get("x-kr-funnel");
  const initialLandingVariant = isLandingVariant(hLanding) ? hLanding : "A";
  const initialFunnelVariant = isFunnelVariant(hFunnel) ? hFunnel : "A";
  const isAdmin = hdrs.get("x-kr-admin") === "1";
  const isPreview = hdrs.get("x-kr-preview") === "1";
  const isModern = initialLandingVariant === "M";

  const currentPath = hdrs.get("x-kr-pathname") || "";
  const isFunnelFocusedPage =
    currentPath === "/selg" ||
    currentPath === "/koble-til-megler" ||
    currentPath === "/sell" ||
    currentPath === "/connect-agency" ||
    currentPath === "/takk";
  const hasAnalyticsConsent = !isPreview && cks.get("kr_consent")?.value === "all";
  const googleAdsTagScriptId = GOOGLE_ADS_GTM_ID || GOOGLE_ADS_ID;
  const googleAdsTagScriptSrc = googleAdsTagScriptId
    ? getGoogleTagScriptSrc(googleAdsTagScriptId)
    : "";
  const googleAdsConfigId =
    GOOGLE_ADS_ID ||
    (!googleAdsTagScriptId.startsWith("GTM-") ? googleAdsTagScriptId : "");
  const analyticsGtmId =
    GTM_TAG_ID && GTM_TAG_ID !== googleAdsTagScriptId ? GTM_TAG_ID : "";
  const shouldPushGtmStart =
    googleAdsTagScriptId.startsWith("GTM-") || analyticsGtmId.startsWith("GTM-");

  const gaConsentDefault = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.__krGaConsentInit = true;
    gtag('set', 'url_passthrough', true);
    gtag('set', 'ads_data_redaction', true);
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500
    });
    ${
      hasAnalyticsConsent
        ? `if (!window.location.pathname.startsWith('/admin')) {
      gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
    }`
        : ""
    }
    ${
      shouldPushGtmStart
        ? `window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });`
        : ""
    }
  `;

  const gtagInit = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

  const gaConfig = [
    googleAdsConfigId ? `gtag('config', '${googleAdsConfigId}', { allow_enhanced_conversions: true });` : "",
    GA_MEASUREMENT_ID
      ? `gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });`
      : "",
  ]
    .filter(Boolean)
    .join("\n    ");

  const siteJsonLd = buildSiteJsonLd();

  return (
    <html
      lang={initialLang === "no" ? "nb" : "en"}
      data-theme={isModern ? "modern" : "classic"}
      suppressHydrationWarning
      className={`${albertSans.variable} ${sourceSerif.variable} ${bricolage.variable} ${manrope.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: gaConsentDefault }} />
        {googleAdsTagScriptSrc && <script async src={googleAdsTagScriptSrc} />}
        <script dangerouslySetInnerHTML={{ __html: gtagInit }} />
        {gaConfig && <script dangerouslySetInnerHTML={{ __html: gaConfig }} />}
        {analyticsGtmId && (
          <script async src={getGoogleTagScriptSrc(analyticsGtmId)} />
        )}
      </head>
      <body
        className={`min-h-screen flex flex-col antialiased font-normal ${
          isFunnelFocusedPage ? "pb-0" : "pb-[84px] md:pb-0"
        } ${
          isModern ? "bg-[#F4F5F0] text-[#1D281C]" : "bg-[#FFFFFF] text-[#292823]"
        }`}
      >
        <AppProvider
          initialLang={initialLang}
          initialLandingVariant={initialLandingVariant}
          initialFunnelVariant={initialFunnelVariant}
          isAdmin={isAdmin}
          isPreview={isPreview}
        >
          <AdminPreviewBar />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <MobileBottomNav />
          <Tracker />
          <CookieBanner />
        </AppProvider>
      </body>
    </html>
  );
}
