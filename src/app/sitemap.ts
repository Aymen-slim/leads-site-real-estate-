import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { NORWAY_CITIES } from "@/data/norwayData";
import { NORWAY_GUIDES } from "@/data/norwayGuidesData";
import { NORWAY_MUNICIPALITIES_TAX, TOOL_CATALOG } from "@/data/norwayToolsData";

// Deterministic release/data timestamps so Googlebot trusts lastmod signals
// instead of ignoring a timestamp that changes on every crawl.
const CORE_LAST_MODIFIED = new Date("2026-12-17T00:00:00Z");
const DATA_LAST_MODIFIED = new Date("2026-12-17T00:00:00Z");

const MARKET_UPDATE = new Date("2026-12-29T00:00:00Z");
const UPDATED_TOOLS = new Set([
  "price-per-m2", "bridge-loan", "broker-fee", "net-cash",
  "capital-gains-tax", "rent-or-sell", "property-tax", "sun-conditions",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: MARKET_UPDATE, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/verktoy`, lastModified: CORE_LAST_MODIFIED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/koble-til-megler`, lastModified: CORE_LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/om-oss`, lastModified: CORE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/kontakt`, lastModified: CORE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/personvern`, lastModified: CORE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.3 },
  ];

  const toolPages: MetadataRoute.Sitemap = TOOL_CATALOG.map((tool) => ({
    url: `${SITE_URL}${tool.path}`,
    lastModified: UPDATED_TOOLS.has(tool.slug) ? MARKET_UPDATE : DATA_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const cityPages: MetadataRoute.Sitemap = NORWAY_CITIES.flatMap((city) => [
    {
      url: `${SITE_URL}/boligpris/${encodeURIComponent(city.id)}`,
      lastModified: MARKET_UPDATE,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    ...city.neighborhoods.map((area) => ({
      url: `${SITE_URL}/boligpris/${encodeURIComponent(city.id)}/${encodeURIComponent(area.id)}`,
      lastModified: MARKET_UPDATE,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ]);

  const guidePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/guider`,
      lastModified: MARKET_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...NORWAY_GUIDES.map((g) => ({
      url: `${SITE_URL}/guider/${encodeURIComponent(g.slug)}`,
      lastModified: new Date(Math.max(DATA_LAST_MODIFIED.getTime(), Date.parse(g.updatedAt))),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  const municipalityTaxPages: MetadataRoute.Sitemap = NORWAY_MUNICIPALITIES_TAX.map(
    (m) => ({
      url: `${SITE_URL}/verktoy/eiendomsskatt/${encodeURIComponent(m.id)}`,
      lastModified: MARKET_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [...corePages, ...guidePages, ...toolPages, ...cityPages, ...municipalityTaxPages];
}
