import type { Metadata } from "next";
import Link from "next/link";
import groups from "@/data/housingQuestions.json";
import { HousingQuestions } from "@/components/HousingQuestions";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGES,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";
import { NORWAY_GUIDES } from "@/data/norwayGuidesData";
import { TOOL_CATALOG } from "@/data/norwayToolsData";
import {
  ArrowRightIcon,
  ClockFastIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { ToolIcon } from "@/components/ToolIcon";

const count = groups.reduce((sum, group) => sum + group.items.length, 0);
const HUB_TITLE = `Boligsalg og boligverdi – ${count} spørsmål og svar | VurderBoligen`;
const HUB_DESCRIPTION =
  `Hva koster megler, takst og tinglysing? Finn ${count} svar med kilder og regneeksempler om boligpriser, utkjøp, eiendomsskatt og salg.`;
const HUB_CANONICAL = `${SITE_URL}/guider`;

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  keywords: [
    "guider boligsalg norge",
    "selge bolig guide 2026",
    "verdivurdering og e-takst",
    "hva koster eiendomsmegler",
    "skatt ved salg av bolig",
    "selge arvet bolig",
    "selge hytte",
  ],
  alternates: { canonical: HUB_CANONICAL },
  openGraph: {
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    url: HUB_CANONICAL,
    siteName: "VurderBoligen",
    locale: "nb_NO",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
};

const FEATURED_TOOL_SLUGS = [
  "price-per-m2",
  "broker-fee",
  "capital-gains-tax",
  "net-cash",
  "inherited-property",
  "cabin-cost",
] as const;

export default function GuidesHubPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Forside", url: `${SITE_URL}/` },
    { name: "Guider", url: HUB_CANONICAL },
  ]);

  const collectionPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Guider for boligselgere og ${count} spørsmål om bolig og salg`,
    description: HUB_DESCRIPTION,
    url: HUB_CANONICAL,
    inLanguage: "nb",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Norske selgerguider — VurderBoligen",
    numberOfItems: NORWAY_GUIDES.length,
    itemListElement: NORWAY_GUIDES.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.titleNo,
      url: `${SITE_URL}/guider/${encodeURIComponent(guide.slug)}`,
    })),
  };

  const featuredTools = FEATURED_TOOL_SLUGS.map((slug) =>
    TOOL_CATALOG.find((t) => t.slug === slug)
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumb,
            collectionPageJsonLd,
            itemListJsonLd,
          ]),
        }}
      />

      <main className="bg-[#FFFFFF] text-[#292823]">
        {/* Hero Header */}
        <section className="bg-[#EDF0E7] border-b border-[#DCE2CF]">
          <div className="kr-container py-10 sm:py-14 space-y-6">
            <nav aria-label="Brødsmulesti">
              <ol className="flex flex-wrap items-center gap-2 text-[14px] text-[#5D726A]">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[#000000] underline decoration-[#5D726A]/60 underline-offset-4"
                  >
                    Forside
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#000000] font-medium" aria-current="page">
                  Guider for boligselgere
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl space-y-4">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
                Kunnskapsbase for norske bolig- og hytteeiere (2026)
              </p>
              <h1 className="kr-h1">
                Guider for boligselgere i Norge
              </h1>
              <p className="kr-body-lg">
                Hva koster det å selge, og hvor mye sitter du igjen med?
                Finn svar i seks guider eller gå rett til spørsmålene om
                boligverdi, skatt, lån og salg.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/koble-til-megler?source=guider-hub"
                rel="nofollow"
                className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] sm:text-[17px] font-medium transition-colors"
              >
                <span>Få gratis verdivurdering fra lokal megler</span>
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link
                href="/verktoy"
                className="min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] sm:text-[16px] font-medium transition-colors"
              >
                <span>{`Utforsk ${TOOL_CATALOG.length} gratis boligkalkulatorer`}</span>
              </Link>
              <a href="#sporsmal" className="inline-flex min-h-[48px] items-center gap-2 px-2 text-[#234A39] font-medium underline underline-offset-4">
                Se {count} spørsmål og svar <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        {/* 6 Pillar Guides Grid */}
        <section
          aria-label="Alle selgerguider"
          className="kr-container py-10 sm:py-14 space-y-8"
        >
          <div className="max-w-3xl space-y-2">
            <h2 className="kr-h2-serif">
              Seks hovedguider for boligselgere
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#292823]">
              Kort hovedsvar øverst, oppdaterte 2026-tall og direkte lenker til
              relevante kalkulatorer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NORWAY_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="bg-[#FFFFFF] border border-[#DCE2CF] hover:border-[#5D726A] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium text-[#5D726A]">
                    <span className="uppercase tracking-wide font-semibold">
                      {guide.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#292823]">
                      <ClockFastIcon className="w-4 h-4 text-[#5D726A]" />
                      <span>{guide.readingMinutes} min lesetid</span>
                    </span>
                  </div>

                  <h3 className="text-[22px] sm:text-[24px] leading-snug font-serif text-[#000000]">
                    <Link
                      href={`/guider/${guide.slug}`}
                      className="hover:underline decoration-[#5D726A] underline-offset-4"
                    >
                      {guide.titleNo}
                    </Link>
                  </h3>

                  <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#292823]">
                    {guide.summaryNo}
                  </p>

                  <dl className="grid grid-cols-2 gap-3 bg-[#EDF0E7] border border-[#DCE2CF] p-3.5">
                    {guide.keyFacts.slice(0, 2).map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-[12px] uppercase tracking-wide text-[#5D726A] font-semibold">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 text-[14px] sm:text-[15px] font-semibold text-[#000000] tabular-nums">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-2 border-t border-[#EDF0E7] flex items-center justify-between gap-4">
                  <span className="text-[13px] text-[#5A5954]">
                    {guide.updatedLabelNo}
                  </span>
                  <Link
                    href={`/guider/${guide.slug}`}
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-[#000000] underline decoration-[#5D726A] underline-offset-4 hover:text-[#5D726A]"
                  >
                    <span>Les guiden om {guide.shortTitleNo.toLowerCase()}</span>
                    <ArrowRightIcon className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <HousingQuestions groups={groups} count={count} />

        {/* Companion Calculators Section */}
        <section
          aria-label="Tilhørende boligkalkulatorer"
          className="bg-[#EDF0E7] border-y border-[#DCE2CF]"
        >
          <div className="kr-container py-10 sm:py-14 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <h2 className="kr-h2-serif">
                  Regn på dine egne tall med gratis kalkulatorer
                </h2>
                <p className="text-[16px] text-[#292823]">
                  Kombiner rådene i guidene våre med umiddelbare beregninger for
                  kvadratmeterpris, meglerhonorar, gevinstskatt, arveoppgjør og
                  hyttekostnader.
                </p>
              </div>
              <Link
                href="/verktoy"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#000000] underline decoration-[#5D726A] underline-offset-4"
              >
                <span>{`Se alle ${TOOL_CATALOG.length} boligkalkulatorer`}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={tool.path}
                  className="bg-[#FFFFFF] border border-[#DCE2CF] hover:border-[#5D726A] p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <span className="w-10 h-10 bg-[#DCE2CF] border border-[#5D726A] text-[#000000] inline-flex items-center justify-center">
                      <ToolIcon iconKey={tool.iconKey} className="w-5 h-5" />
                    </span>
                    <h3 className="text-[18px] font-medium text-[#000000]">
                      {tool.shortTitleNo}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#292823]">
                      {tool.descNo}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#000000] underline decoration-[#5D726A] underline-offset-4">
                    <span>Åpne {tool.shortTitleNo.toLowerCase()}</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Standards & Bottom Conversion CTA */}
        <section className="kr-container py-10 sm:py-14 space-y-8">
          <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
                <ShieldCheckIcon className="w-5 h-5" />
                <span>Redaksjonell metodikk og offisielle kilder</span>
              </div>
              <h2 className="kr-h3">
                Oppdatert etter norsk lovverk og markedstall for 2026
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#292823]">
                Alle guider hos VurderBoligen utarbeides av vår redaksjon og
                kvalitetssikres mot primærkilder som Skatteetaten, Kartverket,
                Lovdata, Statistisk sentralbyrå (SSB), Eiendom Norge og
                Forbrukerrådet. Veiledningene er laget for å gi norske
                boligeiere et trygt beslutningsgrunnlag før kontakt med megler,
                bank eller skatterådgiver.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/koble-til-megler?source=guider-hub"
                rel="nofollow"
                className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] font-medium transition-colors"
              >
                <span>Bestill uforpliktende verdivurdering</span>
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
