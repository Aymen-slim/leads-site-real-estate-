import { marketFor } from "@/lib/ssbPrices";
import type { Metadata } from "next";
import {
  getMunicipalityTax,
  getToolBySlug,
  MunicipalityTaxRule,
  NORWAY_MUNICIPALITIES_TAX,
  ToolCatalogEntry,
} from "@/data/norwayToolsData";
import {
  CityData,
  NORWAY_CITIES,
  NeighborhoodData,
  formatNok,
} from "@/data/norwayData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://vurderboligen.no"
).replace(/\/$/, "");

export const OG_IMAGE_URL = `${SITE_URL}/images/og-vurderboligen.jpg`;

export const DEFAULT_OG_IMAGES = [
  {
    url: OG_IMAGE_URL,
    width: 1200,
    height: 630,
    alt: "VurderBoligen — Gratis norske boligkalkulatorer og lokal verdivurdering",
  },
];

export function decodeRouteSlug(raw: string): string {
  try {
    return decodeURIComponent(raw).trim().toLowerCase();
  } catch {
    return raw.trim().toLowerCase();
  }
}

function normalizeAsciiSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a");
}

export function findCityBySlug(rawCitySlug: string): CityData | undefined {
  const decoded = decodeRouteSlug(rawCitySlug);
  const ascii = normalizeAsciiSlug(decoded);
  return NORWAY_CITIES.find(
    (c) => c.id.toLowerCase() === decoded || normalizeAsciiSlug(c.id) === ascii
  );
}

export function findAreaBySlug(
  city: CityData,
  rawAreaSlug: string
): NeighborhoodData | undefined {
  const decoded = decodeRouteSlug(rawAreaSlug);
  const ascii = normalizeAsciiSlug(decoded);
  return city.neighborhoods.find(
    (n) => n.id.toLowerCase() === decoded || normalizeAsciiSlug(n.id) === ascii
  );
}

export function findMunicipalityBySlug(
  rawSlug: string
): MunicipalityTaxRule | undefined {
  const decoded = decodeRouteSlug(rawSlug);
  const ascii = normalizeAsciiSlug(decoded);
  return (
    getMunicipalityTax(decoded) ||
    NORWAY_MUNICIPALITIES_TAX.find(
      (m) =>
        m.id.toLowerCase() === decoded || normalizeAsciiSlug(m.id) === ascii
    )
  );
}

function trimMeta(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function formatPromilleNo(value: number): string {
  const fixed = Number.isInteger(Math.round(value * 100) / 10)
    ? value.toFixed(1)
    : value.toFixed(2);
  return fixed.replace(".", ",");
}

function fitAreaDisplayName(areaName: string, prefix: string, suffix: string, maxLen = 60): string {
  const full = `${prefix}${areaName}${suffix}`;
  if (full.length <= maxLen) return full;
  const parts = areaName.split(" / ").map((p) => p.trim()).filter(Boolean);
  for (let count = parts.length - 1; count >= 1; count--) {
    const candidate = `${prefix}${parts.slice(0, count).join(" / ")}${suffix}`;
    if (candidate.length <= maxLen) return candidate;
  }
  const shorterSuffix = " 2026 — Pris/m²";
  for (let count = parts.length; count >= 1; count--) {
    const candidate = `${prefix}${parts.slice(0, count).join(" / ")}${shorterSuffix}`;
    if (candidate.length <= maxLen) return candidate;
  }
  return trimMeta(`${prefix}${parts[0] || areaName}${shorterSuffix}`, maxLen);
}

export function buildSiteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "VurderBoligen",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/vurderboligen-logo.png`,
      },
      description:
        "Uavhengig norsk plattform med 15 gratis boligkalkulatorer, lokale kvadratmeterpriser og uforpliktende verdivurdering fra lokale eiendomsmeglere i Norge.",
      publishingPrinciples: `${SITE_URL}/om-oss`,
      areaServed: {
        "@type": "Country",
        name: "Norway",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        url: `${SITE_URL}/kontakt`,
        availableLanguage: ["Norwegian", "English"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "VurderBoligen",
      url: SITE_URL,
      inLanguage: ["nb", "en"],
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ];
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildToolMetadata(slug: string): Metadata {
  const tool = getToolBySlug(slug);
  if (!tool) {
    return {
      title: "Gratis boligkalkulator | VurderBoligen",
      description:
        "Gratis norske boligkalkulatorer og lokal verdivurdering fra erfarne eiendomsmeglere.",
      openGraph: {
        images: DEFAULT_OG_IMAGES,
      },
      twitter: {
        card: "summary_large_image",
        images: [OG_IMAGE_URL],
      },
    };
  }

  const canonical = `${SITE_URL}${tool.path}`;
  const title =
    tool.seoTitleNo.length <= 62
      ? tool.seoTitleNo
      : trimMeta(`${tool.shortTitleNo} kalkulator (2026) | VurderBoligen`, 60);
  const description = trimMeta(tool.seoDescNo, 156);

  return {
    title,
    description,
    keywords: tool.seoKeywordsNo,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "VurderBoligen",
      locale: "nb_NO",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function buildToolJsonLd(tool: ToolCatalogEntry) {
  const url = `${SITE_URL}${tool.path}`;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Forside", url: `${SITE_URL}/` },
    { name: "Verktøy", url: `${SITE_URL}/verktoy` },
    { name: tool.shortTitleNo, url },
  ]);

  const webApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.titleNo,
    description: tool.seoDescNo,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    inLanguage: ["nb", "en"],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NOK",
    },
    provider: {
      "@id": `${SITE_URL}/#organization`,
      "@type": "Organization",
      name: "VurderBoligen",
      url: SITE_URL,
    },
  };

  const faqPage =
    tool.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tool.faqs.map((item) => ({
            "@type": "Question",
            name: item.qNo,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.aNo,
            },
          })),
        }
      : null;

  return faqPage ? [breadcrumb, webApp, faqPage] : [breadcrumb, webApp];
}

export function buildLocalPriceMetadata(
  city: CityData,
  area?: NeighborhoodData
): Metadata {
  if (area) {
    const title = fitAreaDisplayName(
      area.name,
      "Boligpris ",
      " 2026 — Pris/m² & kalkulator",
      60
    );
    const priceIntro = `Se anslått kvadratmeterpris i ${area.name} i ${city.name} (${formatNok(area.housePriceM2)} per m²).`;
    const detailed = `${priceIntro} Sammenlign med nærliggende områder og se priseksempler.`;
    const description = detailed.length <= 156
      ? detailed
      : `${priceIntro} Se priseksempler og sammenlign nabolag.`;
    const canonical = `${SITE_URL}/boligpris/${encodeURIComponent(
      city.id
    )}/${encodeURIComponent(area.id)}`;
    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: "VurderBoligen",
        locale: "nb_NO",
        type: "website",
        images: DEFAULT_OG_IMAGES,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [OG_IMAGE_URL],
      },
    };
  }

  const market = marketFor(city.id);
  const title = `Boligpriser i ${city.name} 2026 – kvadratmeterpris og salg`;
  const description = market
    ? `I ${city.name} var snittet ${formatNok(market.rows[0].price)} per m² i 3. kvartal 2026. Se SSB-tall etter boligtype og lokale anslag for ${city.neighborhoods.length} områder.`
    : `Sammenlign kvadratmeterpris og anslått salgstid i ${city.neighborhoods.length} områder i ${city.name}.`;
  const canonical = `${SITE_URL}/boligpris/${encodeURIComponent(city.id)}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "VurderBoligen",
      locale: "nb_NO",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function buildLocalPriceJsonLd(
  city: CityData,
  area?: NeighborhoodData
) {
  const cityUrl = `${SITE_URL}/boligpris/${encodeURIComponent(city.id)}`;
  const avgHouse = Math.round(
    city.neighborhoods.reduce((s, n) => s + n.housePriceM2, 0) /
      city.neighborhoods.length
  );
  const avgDays = Math.round(
    city.neighborhoods.reduce((s, n) => s + n.avgDaysToSell, 0) /
      city.neighborhoods.length
  );

  if (area) {
    const areaUrl = `${cityUrl}/${encodeURIComponent(area.id)}`;
    const diffPct = Math.round(
      ((area.housePriceM2 - avgHouse) / avgHouse) * 100
    );
    const diffLabel =
      diffPct > 0
        ? `${diffPct} % over snittet av områdeanslagene i ${city.name}`
        : diffPct < 0
        ? `${Math.abs(diffPct)} % under snittet av områdeanslagene i ${city.name}`
        : `på nivå med snittet i ${city.name}`;

    const breadcrumb = buildBreadcrumbJsonLd([
      { name: "Forside", url: `${SITE_URL}/` },
      { name: "Pris per m²", url: `${SITE_URL}/verktoy/pris-per-m2` },
      { name: city.name, url: cityUrl },
      { name: area.name, url: areaUrl },
    ]);

    const webPage = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `Boligpris i ${area.name}, ${city.name} (2026)`,
      url: areaUrl,
      inLanguage: "nb",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: {
        "@type": "Place",
        name: `${area.name}, ${city.name}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: city.name,
          addressRegion: city.regionNo,
          addressCountry: "NO",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: area.lat,
          longitude: area.lng,
        },
      },
    };

    const faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `Hva er gjennomsnittlig kvadratmeterpris i ${area.name} i 2026?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Veiledende kvadratmeterpris (BRA-i) for bolig i ${area.name} (${city.name}) er ca. ${formatNok(
              area.housePriceM2
            )}/m², som ligger ${diffLabel}.`,
          },
        },
        {
          "@type": "Question",
          name: `Hvor lang tid tar det å selge bolig i ${area.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Gjennomsnittlig omsetningstid i ${area.name} er ca. ${area.avgDaysToSell} dager, med en estimert årsvekst på +${area.yoyGrowthPct} % og etterspørselsscore ${area.buyerDemandScore}/100.`,
          },
        },
        {
          "@type": "Question",
          name: `Hva er en bolig på 150 m² verdt i ${area.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `Basert på bydelssnittet på ${formatNok(
              area.housePriceM2
            )}/m² har en 150 m² bolig i ${area.name} en veiledende verdi rundt ${formatNok(
              area.housePriceM2 * 150
            )}, før justering for standard, solforhold og beliggenhet.`,
          },
        },
      ],
    };

    return [breadcrumb, webPage, faq];
  }

  const sortedByPrice = [...city.neighborhoods].sort(
    (a, b) => b.housePriceM2 - a.housePriceM2
  );
  const highest = sortedByPrice[0];
  const lowest = sortedByPrice[sortedByPrice.length - 1];

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Forside", url: `${SITE_URL}/` },
    { name: "Pris per m²", url: `${SITE_URL}/verktoy/pris-per-m2` },
    { name: city.name, url: cityUrl },
  ]);

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Boligpriser i ${city.name} 2026 – kvadratmeterpris og salg`,
    url: cityUrl,
    inLanguage: "nb",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: {
      "@type": "City",
      name: city.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: city.name,
        addressRegion: city.regionNo,
        addressCountry: "NO",
      },
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Hva er snittet for områdene i ${city.name} i kalkulatoren?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Det uvektede snittet for ${city.neighborhoods.length} områdeanslag i ${city.name} er ca. ${formatNok(
            avgHouse
          )}/m² (BRA-i), fra ${formatNok(lowest.housePriceM2)}/m² i ${
            lowest.name
          } til ${formatNok(highest.housePriceM2)}/m² i ${highest.name}.`,
        },
      },
      {
        "@type": "Question",
        name: `Hvor lang tid tar et boligsalg i ${city.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Anslått salgstid i ${city.name} ligger rundt ${avgDays} dager, men varierer etter bydel, boligtype og prisnivå.`,
        },
      },
    ],
  };

  return [breadcrumb, webPage, faq];
}

export function buildPropertyTaxMetadata(municipalityId: string): Metadata {
  const rule = findMunicipalityBySlug(municipalityId);
  if (!rule) return buildToolMetadata("property-tax");

  const promilleStr = formatPromilleNo(rule.promilleHome);
  let title: string;
  let description: string;

  if (rule.id === "oslo") {
    title = "Eiendomsskatt i Oslo 2026 og 2027 – satser og kalkulator";
    description = "Regn ut eiendomsskatt for 2026 med 1,7 promille og inntil 4,9 mill. kr i bunnfradrag per boenhet. Oslo fjerner skatten på bolig og fritidsbolig i 2027.";
  } else if (rule.hasResidentialTax) {
    if (rule.bunnfradragHome > 0) {
      const preferred = `Eiendomsskatt ${rule.name} 2026 — Kalkulator & bunnfradrag`;
      title =
        preferred.length <= 60
          ? preferred
          : trimMeta(`Eiendomsskatt ${rule.name} 2026 — Kalkulator (${promilleStr} ‰)`, 60);
      const taxFreeThreshold = Math.round(
        rule.bunnfradragHome / (1 - rule.reductionFactor)
      );
      description = trimMeta(
        `Beregn din eiendomsskatt i ${rule.name} for 2026 (${promilleStr} ‰, bunnfradrag ${formatNok(
          rule.bunnfradragHome
        )}). Se grensen på ca. ${formatNok(
          taxFreeThreshold
        )}, tabell per boligverdi og klagetips.`,
        156
      );
    } else {
      const preferred = `Eiendomsskatt ${rule.name} 2026 — Kalkulator (${promilleStr} ‰)`;
      title =
        preferred.length <= 60
          ? preferred
          : trimMeta(`Eiendomsskatt ${rule.name} 2026 — Kalkulator & sats`, 60);
      description = trimMeta(
        `Regn ut årlig eiendomsskatt i ${rule.name} (${rule.countyNo}) for 2026 med ${promilleStr} ‰ og 30 % reduksjon. Tabell per boligverdi, hytteregler og klagefrist.`,
        156
      );
    }
  } else {
    title = `Eiendomsskatt i ${rule.name} 2026 – 0 kr for bolig`;
    description = `${rule.name} har ingen eiendomsskatt på bolig i 2026. Se forskjellen på eiendomsskatt og kommunale gebyrer, og sammenlign med andre kommuner.`;
  }

  const canonical = `${SITE_URL}/verktoy/eiendomsskatt/${encodeURIComponent(
    rule.id
  )}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "VurderBoligen",
      locale: "nb_NO",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export function buildPropertyTaxJsonLd(rule: MunicipalityTaxRule) {
  const url = `${SITE_URL}/verktoy/eiendomsskatt/${encodeURIComponent(
    rule.id
  )}`;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Forside", url: `${SITE_URL}/` },
    { name: "Verktøy", url: `${SITE_URL}/verktoy` },
    { name: "Eiendomsskatt", url: `${SITE_URL}/verktoy/eiendomsskatt` },
    { name: rule.name, url },
  ]);

  const webApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `Eiendomsskattkalkulator for ${rule.name} (2026)`,
    description: `Beregn eiendomsskatt for bolig og fritidsbolig i ${rule.name} kommune (${rule.countyNo}) i 2026.`,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    inLanguage: ["nb", "en"],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NOK",
    },
    provider: {
      "@id": `${SITE_URL}/#organization`,
      "@type": "Organization",
      name: "VurderBoligen",
      url: SITE_URL,
    },
  };

  const taxFreeThreshold =
    rule.hasResidentialTax && rule.bunnfradragHome > 0
      ? Math.round(rule.bunnfradragHome / (1 - rule.reductionFactor))
      : 0;

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Har ${rule.name} kommune eiendomsskatt på bolig i 2026?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: rule.hasResidentialTax
            ? `Ja, ${rule.name} krever inn ${rule.promilleHome
                .toFixed(2)
                .replace(".", ",")} promille eiendomsskatt på bolig i 2026${
                rule.bunnfradragHome > 0
                  ? ` med et bunnfradrag på ${formatNok(
                      rule.bunnfradragHome
                    )} etter 30 % lovbestemt reduksjonsfaktor.`
                  : " uten bunnfradrag etter 30 % lovbestemt reduksjonsfaktor."
              }`
            : `Nei, ${rule.name} kommune har ikke eiendomsskatt på bolig og fritidsbolig i 2026.`,
        },
      },
      {
        "@type": "Question",
        name: `Når må man betale eiendomsskatt på bolig i ${rule.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: !rule.hasResidentialTax
            ? `Boligeiere i ${rule.name} betaler 0 kr i kommunal eiendomsskatt på bolig i 2026.`
            : taxFreeThreshold > 0
            ? `Med ${formatNok(
                rule.bunnfradragHome
              )} i bunnfradrag og 30 % reduksjonsfaktor betaler man først eiendomsskatt når boligens markedsverdi overstiger ca. ${formatNok(
                taxFreeThreshold
              )}.`
            : `${rule.name} har ikke bunnfradrag på bolig, slik at eiendomsskatt beregnes fra første krone av skattegrunnlaget (70 % av markedsverdi).`,
        },
      },
    ],
  };

  return [breadcrumb, webApp, faq];
}
