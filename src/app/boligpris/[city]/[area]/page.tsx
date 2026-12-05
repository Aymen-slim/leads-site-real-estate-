import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  buildLocalPriceJsonLd,
  buildLocalPriceMetadata,
  decodeRouteSlug,
  findAreaBySlug,
  findCityBySlug,
} from "@/lib/seo";
import { PricePerM2Tool } from "@/components/tools/PricePerM2Tool";
import { LocalPriceSeoBrief } from "@/components/LocalMarketSeoBrief";

interface PageProps {
  params: Promise<{ city: string; area: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: citySlug, area: areaSlug } = await params;
  const city = findCityBySlug(citySlug);
  const area = city ? findAreaBySlug(city, areaSlug) : undefined;
  if (!city || !area) return {};
  return buildLocalPriceMetadata(city, area);
}

export default async function LocalAreaPricePage({ params }: PageProps) {
  const { city: citySlug, area: areaSlug } = await params;
  const city = findCityBySlug(citySlug);
  const area = city ? findAreaBySlug(city, areaSlug) : undefined;
  if (!city || !area) notFound();
  if (
    decodeRouteSlug(citySlug) !== city.id.toLowerCase() ||
    decodeRouteSlug(areaSlug) !== area.id.toLowerCase()
  ) {
    permanentRedirect(
      `/boligpris/${encodeURIComponent(city.id)}/${encodeURIComponent(area.id)}`
    );
  }

  const jsonLd = buildLocalPriceJsonLd(city, area);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricePerM2Tool initialCityId={city.id} initialAreaId={area.id} />
      <LocalPriceSeoBrief city={city} area={area} />
    </>
  );
}
