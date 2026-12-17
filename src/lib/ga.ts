// Google Analytics 4 (G-WLJRV4ECG6 / GTM-WMFLTLBQ) + Google Ads Tag (AW-18593489177 / GTM-P3HSLXJH) with Consent Mode v2.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    gtag_report_conversion?: (url?: string) => boolean;
    __krGaLoaded?: string;
    __krGtmLoaded?: Record<string, boolean>;
    __krGaConsentInit?: boolean;
  }
}

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-WLJRV4ECG6";
export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "AW-18593489177";
// Optional explicit event-snippet conversion target (only used when explicitly configured via env;
// active Google Ads lead conversion is tracked via the codeless Google Tag URL rule on /takk).
export const GOOGLE_ADS_CONVERSION_SEND_TO =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO?.trim() || "";
export const GTM_TAG_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-WMFLTLBQ";
export const GOOGLE_ADS_GTM_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_GTM_ID?.trim() || "GTM-P3HSLXJH";
export const GTM_IDS = Array.from(
  new Set([GTM_TAG_ID, GOOGLE_ADS_GTM_ID].filter(Boolean))
);

export function getGaId(): string {
  return GA_MEASUREMENT_ID;
}

export function getGoogleAdsId(): string {
  return GOOGLE_ADS_ID;
}

export function getGtmId(): string {
  return GTM_TAG_ID;
}

export function getGtmIds(): string[] {
  return GTM_IDS;
}

export function getGoogleTagScriptSrc(id: string): string {
  const encodedId = encodeURIComponent(id);
  return id.startsWith("GTM-")
    ? `https://www.googletagmanager.com/gtm.js?id=${encodedId}`
    : `https://www.googletagmanager.com/gtag/js?id=${encodedId}`;
}

function ensureGtagStub() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

export function initGaConsentDefault() {
  const gaId = getGaId();
  const gtmId = getGtmId();
  if ((!gaId && !gtmId) || typeof window === "undefined") return;
  if (window.__krGaConsentInit) return;
  window.__krGaConsentInit = true;
  ensureGtagStub();
  window.gtag?.("set", "url_passthrough", true);
  window.gtag?.("set", "ads_data_redaction", true);
  window.gtag?.("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
  });
}

export function enableGoogleAnalytics(props?: {
  landing_variant?: string;
  funnel_variant?: string;
}) {
  const gaId = getGaId();
  const gtmIds = getGtmIds();
  if ((!gaId && gtmIds.length === 0) || typeof window === "undefined") return;
  ensureGtagStub();

  window.gtag?.("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
  });

  window.__krGtmLoaded = window.__krGtmLoaded || {};
  let pushedGtmStart = false;
  for (const gtmId of gtmIds) {
    if (window.__krGtmLoaded[gtmId]) continue;
    window.__krGtmLoaded[gtmId] = true;
    const alreadyLoaded = Boolean(
      document.querySelector(`script[src*="id=${encodeURIComponent(gtmId)}"]`)
    );
    if (!alreadyLoaded) {
      const tagScript = document.createElement("script");
      tagScript.async = true;
      if (gtmId.startsWith("GTM-") && !pushedGtmStart) {
        window.dataLayer?.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
        pushedGtmStart = true;
      }
      tagScript.src = getGoogleTagScriptSrc(gtmId);
      tagScript.dataset.krGtm = gtmId;
      document.head.appendChild(tagScript);
    }
  }

  if (gaId && window.__krGaLoaded !== gaId) {
    window.__krGaLoaded = gaId;
    if (!window.__krGaConsentInit) {
      window.gtag?.("js", new Date());
    }
    window.gtag?.("config", gaId, {
      send_page_view: false,
    });
  }

  if (props) {
    window.gtag?.("set", "user_properties", props);
  }
}

export function disableGoogleAnalytics() {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("consent", "update", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export function sendGaEvent(name: string, params: Record<string, unknown> = {}) {
  const gaId = getGaId();
  if (!gaId || typeof window === "undefined" || !window.__krGaLoaded || !window.gtag) return;
  window.gtag("event", name, params);
}

export function normalizeNorwegianPhoneE164(rawPhone?: string | null): string | null {
  if (!rawPhone) return null;
  const cleaned = rawPhone.trim();
  if (!cleaned) return null;
  if (cleaned.startsWith("+")) {
    const digits = cleaned.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }
  const digits = cleaned.replace(/\D/g, "");
  if (digits.startsWith("0047") && digits.length === 12) {
    return `+47${digits.slice(4)}`;
  }
  if (digits.startsWith("47") && digits.length === 10) {
    return `+${digits}`;
  }
  if (digits.length === 8) {
    return `+47${digits}`;
  }
  return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
}

export function setGoogleAdsEnhancedUserData(params: {
  phone?: string | null;
  email?: string | null;
}) {
  if (typeof window === "undefined") return;
  const phoneNumber = normalizeNorwegianPhoneE164(params.phone);
  const email = params.email?.trim().toLowerCase() || null;
  if (!phoneNumber && !email) return;
  try {
    ensureGtagStub();
    const userData: Record<string, string> = {};
    if (phoneNumber) userData.phone_number = phoneNumber;
    if (email) userData.email = email;
    window.gtag?.("set", "user_data", userData);
  } catch {
    // Ignore third-party tag errors.
  }
}

export function reportGoogleAdsConversion(options?: {
  transactionId?: string | null;
  phone?: string | null;
  email?: string | null;
  consented?: boolean;
}): boolean {
  if (typeof window === "undefined") return false;
  try {
    const txId = options?.transactionId?.trim() || "";
    const dedupeKey = txId ? `kr_ads_conv_sent_${txId}` : "";
    if (dedupeKey) {
      try {
        if (sessionStorage.getItem(dedupeKey) === "1") return false;
        sessionStorage.setItem(dedupeKey, "1");
      } catch {
        // Private browsing storage error; continue gracefully.
      }
    }

    ensureGtagStub();

    if (options?.consented) {
      setGoogleAdsEnhancedUserData({
        phone: options.phone,
        email: options.email,
      });
    }

    if (GOOGLE_ADS_CONVERSION_SEND_TO) {
      window.gtag?.("event", "conversion", {
        send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
        ...(txId ? { transaction_id: txId } : {}),
      });
      return true;
    }

    return Boolean(options?.consented && (options?.phone || options?.email));
  } catch {
    // Never let a third-party/ad-blocker gtag error interrupt lead confirmation.
  }
  return false;
}
