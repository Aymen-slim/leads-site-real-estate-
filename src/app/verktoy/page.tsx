import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGES,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";
import { TOOL_CATALOG } from "@/data/norwayToolsData";
import { ToolsHubClient } from "@/components/tools/ToolsHubClient";

export const metadata: Metadata = {
  title: "14 gratis boligkalkulatorer i Norge (2026) | VurderBoligen",
  description:
    "Gratis norske boligkalkulatorer: pris per m², netto utbetalt, meglerkostnad, gevinstskatt, utkjøp av samboer, eiendomsskatt, hytte og solforhold.",
  alternates: { canonical: `${SITE_URL}/verktoy` },
  openGraph: {
    title: "14 gratis boligkalkulatorer i Norge (2026) | VurderBoligen",
    description:
      "Beregn boligverdi, skatt, meglerkostnader, eiendomsskatt, utkjøp av samboer og solforhold gratis på sekunder.",
    url: `${SITE_URL}/verktoy`,
    siteName: "VurderBoligen",
    locale: "nb_NO",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "14 gratis boligkalkulatorer i Norge (2026) | VurderBoligen",
    description:
      "Beregn boligverdi, skatt, meglerkostnader og eiendomsskatt gratis på sekunder.",
    images: [OG_IMAGE_URL],
  },
};

export default function FreeToolsHubPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Forside", url: `${SITE_URL}/` },
    { name: "Verktøy", url: `${SITE_URL}/verktoy` },
  ]);
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Gratis norske boligkalkulatorer — VurderBoligen",
    numberOfItems: TOOL_CATALOG.length,
    itemListElement: TOOL_CATALOG.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.titleNo,
      url: `${SITE_URL}${tool.path}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumb, itemListJsonLd]),
        }}
      />
      <ToolsHubClient />
    </>
  );
}
