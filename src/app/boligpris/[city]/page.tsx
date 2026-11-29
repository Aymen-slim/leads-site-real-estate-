import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  buildLocalPriceJsonLd,
  buildLocalPriceMetadata,
  findCityBySlug,
} from "@/lib/seo";
import { PricePerM2Tool } from "@/components/tools/PricePerM2Tool";
import { LocalPriceSeoBrief } from "@/components/LocalMarketSeoBrief";

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = findCityBySlug(citySlug);
  if (!city) return {};
  return buildLocalPriceMetadata(city);
}

export default async function LocalCityPricePage({ params }: PageProps) {
  const { city: citySlug } = await params;
  const city = findCityBySlug(citySlug);
  if (!city) notFound();

  const jsonLd = buildLocalPriceJsonLd(city);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricePerM2Tool initialCityId={city.id} />
      <LocalPriceSeoBrief city={city} />
    </>
  );
}
