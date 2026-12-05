import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  buildPropertyTaxJsonLd,
  buildPropertyTaxMetadata,
  decodeRouteSlug,
  findMunicipalityBySlug,
} from "@/lib/seo";
import { PropertyTaxTool } from "@/components/tools/PropertyTaxTool";
import { MunicipalityTaxSeoBrief } from "@/components/LocalMarketSeoBrief";

interface PageProps {
  params: Promise<{ municipality: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { municipality } = await params;
  return buildPropertyTaxMetadata(municipality);
}

export default async function MunicipalityPropertyTaxPage({ params }: PageProps) {
  const { municipality } = await params;
  const rule = findMunicipalityBySlug(municipality);
  if (!rule) notFound();
  if (decodeRouteSlug(municipality) !== rule.id.toLowerCase()) {
    permanentRedirect(`/verktoy/eiendomsskatt/${encodeURIComponent(rule.id)}`);
  }

  const jsonLd = buildPropertyTaxJsonLd(rule);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PropertyTaxTool initialMunicipalityId={rule.id} />
      <MunicipalityTaxSeoBrief rule={rule} />
    </>
  );
}
