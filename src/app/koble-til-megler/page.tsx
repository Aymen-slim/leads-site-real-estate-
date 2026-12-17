import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { isFunnelVariant, NAV_SOURCE } from "@/lib/ab";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGES,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";
import { SellerFunnel } from "@/components/SellerFunnel";

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const hasParams = Object.keys(params).length > 0;
  return {
    title: "Gratis verdivurdering av bolig — Finn megler | VurderBoligen",
    description:
      "Få en gratis og uforpliktende verdivurdering og sammenlign tilbud fra lokale eiendomsmeglere i Norge på under 60 sekunder.",
    alternates: { canonical: `${SITE_URL}/koble-til-megler` },
    ...(hasParams
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      title: "Gratis verdivurdering av bolig — Finn megler | VurderBoligen",
      description:
        "Sammenlign lokale eiendomsmeglere i Norge og få gratis, uforpliktende verdivurdering.",
      url: `${SITE_URL}/koble-til-megler`,
      siteName: "VurderBoligen",
      locale: "nb_NO",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: "Gratis verdivurdering av bolig — Finn megler | VurderBoligen",
      description:
        "Sammenlign lokale eiendomsmeglere i Norge og få uforpliktende verdivurdering på under 60 sekunder.",
      images: [OG_IMAGE_URL],
    },
  };
}

export const dynamic = "force-dynamic";

export default async function KobleTilMeglerPage() {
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

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Forside", url: `${SITE_URL}/` },
      { name: "Gratis verdivurdering", url: `${SITE_URL}/koble-til-megler` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Gratis verdivurdering og sammenligning av lokale eiendomsmeglere",
      serviceType: "Eiendomsmegling og verdivurdering",
      provider: {
        "@id": `${SITE_URL}/#organization`,
        "@type": "Organization",
        name: "VurderBoligen",
        url: SITE_URL,
      },
      areaServed: {
        "@type": "Country",
        name: "Norway",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NOK",
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SellerFunnel
        initialFormVariant={initialFormVariant}
        initialRouted={initialRouted}
        initialSource={initialSource}
      />
      <section
        aria-label="Slik fungerer gratis verdivurdering i Norge"
        className="max-w-4xl mx-auto px-4 sm:px-6 pb-12 pt-4"
      >
        <div className="bg-[#EDF0E7] border border-[#DCE2CF] p-6 sm:p-8 space-y-5">
          <h2 className="kr-h3">
            Slik får du gratis verdivurdering fra lokale eiendomsmeglere i Norge
          </h2>
          <p className="text-[16px] leading-relaxed text-[#292823]">
            Når du sender inn forespørselen tar det under 60 sekunder. Du får en
            uforpliktende verdivurdering tilpasset din bolig, leilighet eller hytte, og kan
            sammenligne tilbud, provisjon og salgsstrategi fra erfarne lokale
            eiendomsmeglere som kjenner kjøperne i nabolaget ditt.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-4 space-y-1">
              <h3 className="text-[16px] font-semibold text-[#000000]">
                1. Helt uforpliktende
              </h3>
              <p className="text-[14px] text-[#292823] leading-relaxed">
                Tjenesten er gratis for boligselgere i hele Norge, og du velger selv om
                du vil gå videre med et tilbud.
              </p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-4 space-y-1">
              <h3 className="text-[16px] font-semibold text-[#000000]">
                2. Lokalkjente meglere
              </h3>
              <p className="text-[14px] text-[#292823] leading-relaxed">
                Sammenlign verdivurdering, salgsstrategi og markedsføringsplan fra meglere med
                dokumentert salgshistorikk i området.
              </p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-4 space-y-1">
              <h3 className="text-[16px] font-semibold text-[#000000]">
                3. Forbered salget med tall
              </h3>
              <p className="text-[14px] text-[#292823] leading-relaxed">
                Sjekk{" "}
                <Link
                  href="/verktoy/pris-per-m2"
                  className="underline decoration-[#5D726A] underline-offset-4 text-[#000000]"
                >
                  pris per m²
                </Link>{" "}
                og{" "}
                <Link
                  href="/verktoy/meglerkostnad"
                  className="underline decoration-[#5D726A] underline-offset-4 text-[#000000]"
                >
                  meglerkostnad
                </Link>{" "}
                før befaring.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
