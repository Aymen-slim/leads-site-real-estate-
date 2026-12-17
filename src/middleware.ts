import { NextRequest, NextResponse } from "next/server";
import {
  AB_COOKIE,
  AB_COOKIE_MAX_AGE,
  FUNNEL_PATHS,
  FunnelVariant,
  PREVIEW_COOKIE,
  isFunnelVariant,
  isVariantForExperiment,
  parseAbCookie,
  parsePreviewCookie,
  resolveAssignment,
  resolveFormVariant,
  serializeAbCookie,
  serializePreviewCookie,
} from "@/lib/ab";
import { getSiteConfig } from "@/lib/config";
import { ADMIN_COOKIE, authConfigured, verifySessionToken } from "@/lib/auth";

const PUBLIC_ADMIN_PATHS = ["/admin/login", "/api/admin/login"];

// Permanently removed empty-land-plot URLs. Returning 410 Gone (instead of
// redirecting to unrelated cabin pages) avoids Soft-404 treatment in Google Search.
const GONE_PATHS = new Set([
  "/guider/skille-ut-og-selge-tomt",
  "/verktoy/tomtedeling",
  "/tools/land-buildability",
]);

// Known search, social preview, and AI-search crawlers. Pinning these to a single
// deterministic canonical variant prevents A/B H1/content churn across crawls and
// avoids setting unnecessary tracking cookies on crawler responses.
const CRAWLER_UA_RE =
  /googlebot|bingbot|applebot|duckduckbot|yandex|baiduspider|oai-searchbot|chatgpt-user|gptbot|claudebot|claude-searchbot|perplexitybot|facebookexternalhit|linkedinbot|twitterbot|slackbot|whatsapp|ahrefsbot|semrushbot/i;

function isCrawlerUserAgent(ua: string | null): boolean {
  return Boolean(ua && CRAWLER_UA_RE.test(ua));
}

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // ---------- 0. Permanently removed URLs (410 Gone) ----------
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (GONE_PATHS.has(normalizedPath)) {
    return new NextResponse(
      `<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Siden er fjernet (410) | VurderBoligen</title></head><body style="font-family:system-ui,sans-serif;max-width:640px;margin:64px auto;padding:0 20px;color:#292823;line-height:1.6"><h1>Denne siden er fjernet</h1><p>VurderBoligen fokuserer på kalkulatorer og guider for salg av bolig, leilighet og hytte i Norge.</p><p><a href="/verktoy">Se alle gratis boligkalkulatorer</a> · <a href="/guider">Les selgerguidene</a></p></body></html>`,
      {
        status: 410,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "X-Robots-Tag": "noindex, follow",
          "Cache-Control": "public, max-age=3600",
        },
      }
    );
  }

  // ---------- 1. Admin protection ----------
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    if (!authConfigured()) return NextResponse.next();
    if (PUBLIC_ADMIN_PATHS.includes(pathname)) return NextResponse.next();
    const ok = await verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value);
    if (ok) return NextResponse.next();
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const login = req.nextUrl.clone();
    login.pathname = "/admin/login";
    login.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(login);
  }

  // Public API routes need no assignment.
  if (pathname.startsWith("/api/")) return NextResponse.next();

  // ---------- 2. Sticky weighted A/B assignment (deterministic for crawlers) ----------
  const config = await getSiteConfig();
  const isCrawler = isCrawlerUserAgent(req.headers.get("user-agent"));
  const current = parseAbCookie(req.cookies.get(AB_COOKIE)?.value);
  const landing = isCrawler
    ? {
        assignment: {
          v: config.experiments.landing.winner ?? "A",
          ver: config.experiments.landing.version,
        },
        changed: false,
      }
    : resolveAssignment(config.experiments.landing, current.landing);
  const funnel = isCrawler
    ? {
        assignment: {
          v:
            config.experiments.funnel.winner &&
            isFunnelVariant(config.experiments.funnel.winner)
              ? config.experiments.funnel.winner
              : "A",
          ver: config.experiments.funnel.version,
        },
        changed: false,
      }
    : resolveAssignment(config.experiments.funnel, current.funnel);

  // ---------- 3. Admin preview override (logged-in admin, or open preview when auth unset) ----------
  const isAdmin = authConfigured()
    ? await verifySessionToken(req.cookies.get(ADMIN_COOKIE)?.value)
    : Boolean(req.cookies.get(PREVIEW_COOKIE)?.value || searchParams.get("preview"));
  let preview = isAdmin ? parsePreviewCookie(req.cookies.get(PREVIEW_COOKIE)?.value) : {};
  let previewCookieOp: "none" | "set" | "clear" = "none";

  if (isAdmin) {
    const previewParam = searchParams.get("preview");
    if (previewParam === "clear") {
      preview = {};
      previewCookieOp = "clear";
    } else if (previewParam) {
      const [exp, v] = previewParam.split(":");
      if ((exp === "landing" || exp === "funnel") && isVariantForExperiment(exp, v)) {
        preview = { ...preview, [exp]: v };
        previewCookieOp = "set";
      }
    }
  }

  const effectiveLanding = preview.landing ?? landing.assignment.v;
  const effectiveFunnelRaw = preview.funnel ?? funnel.assignment.v;
  const effectiveFunnel: FunnelVariant = isFunnelVariant(effectiveFunnelRaw)
    ? effectiveFunnelRaw
    : "A";
  const isPreviewActive = Boolean(isAdmin && (preview.landing || preview.funnel));

  // ---------- 4. Form routing for funnel pages ----------
  const isFunnel = FUNNEL_PATHS.includes(pathname);
  const form = isFunnel
    ? preview.funnel && isFunnelVariant(preview.funnel)
      ? { variant: preview.funnel, routed: true, source: searchParams.get("source") ?? "preview" }
      : resolveFormVariant(config, searchParams.get("source"), effectiveFunnel)
    : null;

  // Strip forged internal headers, then set authoritative server decisions.
  const requestHeaders = new Headers(req.headers);
  for (const h of [
    "x-kr-pathname",
    "x-kr-landing",
    "x-kr-funnel",
    "x-kr-form",
    "x-kr-routed",
    "x-kr-source",
    "x-kr-admin",
    "x-kr-preview",
  ]) {
    requestHeaders.delete(h);
  }
  requestHeaders.set("x-kr-pathname", pathname);
  requestHeaders.set("x-kr-landing", effectiveLanding);
  requestHeaders.set("x-kr-funnel", effectiveFunnel);
  if (isAdmin) requestHeaders.set("x-kr-admin", "1");
  if (isPreviewActive) requestHeaders.set("x-kr-preview", "1");
  if (form) {
    requestHeaders.set("x-kr-form", form.variant);
    requestHeaders.set("x-kr-routed", form.routed ? "1" : "0");
    requestHeaders.set("x-kr-source", form.source);
  }

  const res = NextResponse.next({ request: { headers: requestHeaders } });

  // Edge-cache static editorial SEO pages (guides + /om-oss) for anonymous/crawler
  // traffic without personalized cookies, improving TTFB and crawl efficiency while
  // keeping A/B-tested or personalized requests safely private.
  const isCacheableEditorial =
    (pathname === "/guider" ||
      pathname.startsWith("/guider/") ||
      pathname === "/om-oss") &&
    !isAdmin &&
    !isPreviewActive &&
    !req.cookies.get("kr_lang")?.value &&
    !req.cookies.get(AB_COOKIE)?.value &&
    !req.cookies.get("kr_consent")?.value;

  res.headers.set(
    "Cache-Control",
    isCacheableEditorial
      ? "public, s-maxage=3600, stale-while-revalidate=86400"
      : "private, no-cache, max-age=0, must-revalidate"
  );

  // Prevent parameterized funnel CTA URLs (/koble-til-megler?source=...) from
  // entering Google's index and cannibalizing local city/area/calculator pages,
  // while keeping bare /koble-til-megler indexable and preserving all form routing.
  if (pathname === "/koble-til-megler" && searchParams.toString().length > 0) {
    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || "https://vurderboligen.no"
    ).replace(/\/$/, "");
    res.headers.set("Link", `<${siteUrl}/koble-til-megler>; rel="canonical"`);
    res.headers.set("X-Robots-Tag", "noindex, follow");
  }

  if (!isCrawler && !isPreviewActive && (landing.changed || funnel.changed)) {
    res.cookies.set(
      AB_COOKIE,
      serializeAbCookie({ landing: landing.assignment, funnel: funnel.assignment }),
      {
        path: "/",
        maxAge: AB_COOKIE_MAX_AGE,
        sameSite: "lax",
        httpOnly: true,
        secure: req.nextUrl.protocol === "https:",
      }
    );
  }

  if (previewCookieOp === "set") {
    res.cookies.set(PREVIEW_COOKIE, serializePreviewCookie(preview), {
      path: "/",
      maxAge: 60 * 60 * 4,
      sameSite: "lax",
      httpOnly: true,
      secure: req.nextUrl.protocol === "https:",
    });
  } else if (previewCookieOp === "clear") {
    res.cookies.set(PREVIEW_COOKIE, "", { path: "/", maxAge: 0 });
  }

  return res;
}

export const config = {
  // Skip Next internals, static images and any file with an extension.
  matcher: ["/((?!_next/|images/|favicon\\.ico|.*\\.[a-zA-Z0-9]+$).*)"],
};
