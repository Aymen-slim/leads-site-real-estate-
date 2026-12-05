import type { Metadata } from "next";
import { headers } from "next/headers";
import { isFunnelVariant, NAV_SOURCE } from "@/lib/ab";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGES,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";
import { SellerFunnel } from "@/components/SellerFunnel";

export const metadata: Metadata = {
  title: "Selge bolig eller hytte i Norge — Gratis | VurderBoligen",
  description:
    "Start gratis og uforpliktende verdivurdering av din bolig eller hytte i Norge. Rask matching med lokale meglere.",
  alternates: { canonical: `${SITE_URL}/koble-til-megler` },
  openGraph: {
    title: "Selge bolig eller hytte i Norge — Gratis | VurderBoligen",
    description:
      "Start gratis og uforpliktende verdivurdering av din bolig i Norge.",
    url: `${SITE_URL}/koble-til-megler`,
    siteName: "VurderBoligen",
    locale: "nb_NO",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Selge bolig eller hytte i Norge — Gratis | VurderBoligen",
    description:
      "Start gratis og uforpliktende verdivurdering av din bolig i Norge.",
    images: [OG_IMAGE_URL],
  },
};

export const dynamic = "force-dynamic";

export default async function SelgPage() {
  const h = await headers();
  const hForm = h.get("x-kr-form");
  const hFunnel = h.get("x-kr-funnel");
  const initialFormVariant = isFunnelVariant(hForm)
    ? hForm
    : isFunnelVariant(hFunnel)
    ? hFunnel
    : "A";
  const initialRouted = h.get("x-kr-routed") === "1";
  const initialSource = h.get("x-kr-source") || NAV_SOURCE;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Forside", url: `${SITE_URL}/` },
    { name: "Selge bolig", url: `${SITE_URL}/selg` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <SellerFunnel
        initialFormVariant={initialFormVariant}
        initialRouted={initialRouted}
        initialSource={initialSource}
      />
    </>
  );
}
