import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGES,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";
import {
  getGuideBySlug,
  GuideEntry,
  NORWAY_GUIDES,
} from "@/data/norwayGuidesData";
import { TOOL_CATALOG } from "@/data/norwayToolsData";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckMarkIcon,
  ClockFastIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { ToolIcon } from "@/components/ToolIcon";
import { GuideValuationPicker } from "@/components/GuideValuationPicker";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NORWAY_GUIDES.map((guide) => ({ slug: guide.slug }));
}

function estimateGuideWordCount(guide: GuideEntry): number {
  const chunks: string[] = [
    guide.titleNo,
    guide.subtitleNo,
    guide.summaryNo,
    ...guide.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      ...(section.table
        ? [
            section.table.caption,
            ...section.table.headers,
            ...section.table.rows.flat(),
          ]
        : []),
    ]),
    ...guide.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ];
  return chunks
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return {
      title: "Guide ikke funnet | VurderBoligen",
      description:
        "Les oppdaterte norske guider for boligselgere om verdivurdering, meglerkostnader, skatt, arv og hyttesalg.",
      openGraph: { images: DEFAULT_OG_IMAGES },
      twitter: { card: "summary_large_image", images: [OG_IMAGE_URL] },
    };
  }

  const canonical = `${SITE_URL}/guider/${encodeURIComponent(guide.slug)}`;

  return {
    title: guide.seoTitleNo,
    description: guide.seoDescNo,
    keywords: guide.seoKeywordsNo,
    alternates: { canonical },
    openGraph: {
      title: guide.seoTitleNo,
      description: guide.seoDescNo,
      url: canonical,
      siteName: "VurderBoligen",
      locale: "nb_NO",
      type: "article",
      publishedTime: `${guide.publishedAt}T08:00:00Z`,
      modifiedTime: `${guide.updatedAt}T08:00:00Z`,
      authors: [guide.authorName],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitleNo,
      description: guide.seoDescNo,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const canonical = `${SITE_URL}/guider/${encodeURIComponent(guide.slug)}`;
  const wordCount = estimateGuideWordCount(guide);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Forside", url: `${SITE_URL}/` },
    { name: "Guider", url: `${SITE_URL}/guider` },
    { name: guide.shortTitleNo, url: canonical },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.titleNo,
    description: guide.seoDescNo,
    url: canonical,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    image: [OG_IMAGE_URL],
    datePublished: `${guide.publishedAt}T08:00:00Z`,
    dateModified: `${guide.updatedAt}T08:00:00Z`,
    inLanguage: "nb",
    wordCount,
    keywords: guide.seoKeywordsNo.join(", "),
    articleSection: guide.categoryLabel,
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: guide.authorName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "VurderBoligen",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/vurderboligen-logo.png`,
      },
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const relatedTools = guide.relatedToolSlugs
    .map((toolSlug) => TOOL_CATALOG.find((t) => t.slug === toolSlug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedGuides = guide.relatedGuideSlugs
    .map((guideSlug) => NORWAY_GUIDES.find((g) => g.slug === guideSlug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const ctaHref = `/koble-til-megler?source=guide-${encodeURIComponent(guide.slug)}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, articleJsonLd, faqJsonLd]),
        }}
      />

      <main className="bg-[#FFFFFF] text-[#292823]">
        {/* Top Breadcrumb & Article Header */}
        <section className="bg-[#EDF0E7] border-b border-[#DCE2CF]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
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
                <li>
                  <Link
                    href="/guider"
                    className="hover:text-[#000000] underline decoration-[#5D726A]/60 underline-offset-4"
                  >
                    Guider
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#000000] font-medium" aria-current="page">
                  {guide.shortTitleNo}
                </li>
              </ol>
            </nav>

            <header className="space-y-4">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
                {guide.categoryLabel}
              </p>
              <h1 className="kr-h1">{guide.titleNo}</h1>
              <p className="kr-body-lg">{guide.subtitleNo}</p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[14px] text-[#292823] border-t border-[#DCE2CF]">
                <span>
                  Av <strong className="font-semibold text-[#000000]">{guide.authorName}</strong>{" "}
                  ({guide.authorRole})
                </span>
                <time dateTime={guide.updatedAt} className="text-[#5D726A] font-medium">
                  {guide.updatedLabelNo}
                </time>
                <span className="inline-flex items-center gap-1.5 text-[#5D726A] font-medium">
                  <ClockFastIcon className="w-4 h-4" />
                  <span>{guide.readingMinutes} min lesetid</span>
                </span>
              </div>
            </header>
          </div>
        </section>

        {/* Main Article Body */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
          {/* GEO Direct-Answer Summary Block ("Kort oppsummert") */}
          <section
            aria-label="Kort oppsummert"
            className="bg-[#EDF0E7] border border-[#DCE2CF] border-l-4 border-l-[#5D726A] p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-2">
              <h2 className="text-[14px] font-semibold uppercase tracking-wide text-[#5D726A]">
                Kort oppsummert
              </h2>
              <p className="text-[17px] sm:text-[18px] leading-relaxed text-[#000000] font-normal">
                {guide.summaryNo}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#DCE2CF]">
              {guide.keyFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-[#FFFFFF] border border-[#DCE2CF] p-3.5"
                >
                  <dt className="text-[12px] uppercase tracking-wide font-semibold text-[#5D726A]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#000000] tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Interactive Decision Widget on Top Zero-Click Guide */}
          {guide.slug === "verdivurdering-og-e-takst" && <GuideValuationPicker />}

          {/* Paired Calculator Callout Banner on High-Intent Cost/Tax Guides */}
          {(guide.slug === "hva-koster-eiendomsmegler" ||
            guide.slug === "skatt-ved-salg-av-bolig") &&
            relatedTools[0] && (
              <div className="bg-[#FFFFFF] border-2 border-[#5D726A] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-[#5D726A]">
                    Interaktiv kalkulator (2026)
                  </p>
                  <p className="text-[17px] font-semibold text-[#000000]">
                    {guide.slug === "hva-koster-eiendomsmegler"
                      ? "Vil du beregne eksakt meglerkostnad for din boligverdi?"
                      : "Usikker på om du oppfyller botiden eller må betale 22 % skatt?"}
                  </p>
                </div>
                <Link
                  href={relatedTools[0].path}
                  className="min-h-[48px] shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[15px] font-medium transition-colors"
                >
                  <span>Åpne {relatedTools[0].shortTitleNo.toLowerCase()}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            )}

          {/* Table of Contents */}
          <nav
            aria-label="Innhold i denne guiden"
            className="bg-[#FFFFFF] border border-[#DCE2CF] p-5 sm:p-6 space-y-3"
          >
            <h2 className="text-[15px] font-semibold uppercase tracking-wide text-[#5D726A]">
              Innhold i denne guiden
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 list-decimal list-inside text-[15px] text-[#292823]">
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[#000000] hover:text-[#5D726A] underline decoration-[#DCE2CF] hover:decoration-[#5D726A] underline-offset-4"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#kalkulatorer"
                  className="text-[#000000] hover:text-[#5D726A] underline decoration-[#DCE2CF] hover:decoration-[#5D726A] underline-offset-4"
                >
                  Gratis kalkulatorer til temaet
                </a>
              </li>
              <li>
                <a
                  href="#vanlige-sporsmal"
                  className="text-[#000000] hover:text-[#5D726A] underline decoration-[#DCE2CF] hover:decoration-[#5D726A] underline-offset-4"
                >
                  Ofte stilte spørsmål
                </a>
              </li>
            </ol>
          </nav>

          {/* Substantive Guide Sections */}
          <div className="space-y-10">
            {guide.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-4"
              >
                <h2 className="kr-h2-serif">{section.heading}</h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[17px] leading-[1.7] text-[#292823]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="bg-[#EDF0E7]/60 border border-[#DCE2CF] p-5 sm:p-6 space-y-3">
                    {section.bullets.map((item, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-[16px] leading-relaxed text-[#292823]"
                      >
                        <CheckMarkIcon className="w-5 h-5 text-[#5D726A] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto bg-[#FFFFFF] border border-[#DCE2CF]">
                    <table className="w-full text-left border-collapse">
                      <caption className="text-left px-4 py-3 text-[14px] font-semibold text-[#5D726A] bg-[#EDF0E7] border-b border-[#DCE2CF]">
                        {section.table.caption}
                      </caption>
                      <thead>
                        <tr className="border-b border-[#DCE2CF] bg-[#F7F7F7]">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="py-3 px-4 text-[14px] font-semibold text-[#000000]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EDF0E7]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#EDF0E7]/40">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 px-4 text-[15px] tabular-nums ${
                                  cIdx === 0
                                    ? "font-medium text-[#000000]"
                                    : "text-[#292823]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Prominent Olive-Sage Seller Conversion CTA */}
          <section
            aria-label="Bestill lokal verdivurdering"
            className="bg-[#EDF0E7] border border-[#5D726A] p-6 sm:p-10 space-y-5"
          >
            <div className="space-y-2 max-w-2xl">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
                Neste steg for boligeiere
              </p>
              <h2 className="kr-h2-serif">{guide.ctaHeadlineNo}</h2>
              <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#292823]">
                {guide.ctaBodyNo}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={ctaHref}
                rel="nofollow"
                className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[17px] font-medium transition-colors"
              >
                <span>{guide.ctaButtonNo}</span>
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <span className="text-[14px] text-[#5D726A]">
                100 % gratis og uforpliktende · Svar fra lokale meglere
              </span>
            </div>
          </section>

          {/* Matching Free Calculators */}
          {relatedTools.length > 0 && (
            <section
              id="kalkulatorer"
              aria-label="Anbefalte kalkulatorer"
              className="scroll-mt-24 space-y-5"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="kr-h3">
                    Beregn dine egne tall med gratis kalkulatorer
                  </h2>
                  <p className="text-[15px] text-[#292823]">
                    Bruk disse norske kalkulatorene for å teste tallene direkte
                    på din bolig eller hytte.
                  </p>
                </div>
                <Link
                  href="/verktoy"
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#000000] underline decoration-[#5D726A] underline-offset-4"
                >
                  <span>Se alle {TOOL_CATALOG.length} kalkulatorer</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={tool.path}
                    className="bg-[#FFFFFF] border border-[#BFBFBD] hover:border-[#5D726A] hover:bg-[#EDF0E7]/50 p-5 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-2.5">
                      <span className="w-10 h-10 bg-[#DCE2CF] border border-[#5D726A] text-[#000000] inline-flex items-center justify-center">
                        <ToolIcon iconKey={tool.iconKey} className="w-5 h-5" />
                      </span>
                      <h3 className="text-[18px] font-medium text-[#000000] leading-snug">
                        {tool.shortTitleNo}
                      </h3>
                      <p className="text-[14px] text-[#292823] leading-relaxed">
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
            </section>
          )}

          {/* Visibly Rendered FAQs (aligned with FAQPage JSON-LD) */}
          <section
            id="vanlige-sporsmal"
            aria-label="Ofte stilte spørsmål"
            className="scroll-mt-24 bg-[#FFFFFF] border border-[#DCE2CF] p-6 sm:p-8 space-y-5"
          >
            <h2 className="kr-h2-serif">Ofte stilte spørsmål</h2>
            <dl className="divide-y divide-[#DFDFDF]">
              {guide.faqs.map((faq) => (
                <div key={faq.question} className="py-5 first:pt-1 last:pb-1">
                  <dt className="text-[18px] font-semibold text-[#000000] leading-snug">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-[16px] leading-relaxed text-[#292823]">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Official Authorities & Sources */}
          <section
            id="kilder"
            aria-label="Offisielle kilder og regelverk"
            className="scroll-mt-24 bg-[#EDF0E7] border border-[#DCE2CF] p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 bg-[#DCE2CF] border border-[#5D726A] text-[#5D726A] inline-flex items-center justify-center shrink-0">
                <ShieldCheckIcon className="w-5 h-5" />
              </span>
              <h2 className="kr-h3">Offisielle kilder og regelverk (2026)</h2>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {guide.sources.map((src) => (
                <li key={src.name}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full bg-[#FFFFFF] border border-[#BFBFBD] hover:border-[#5D726A] p-4 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-medium text-[#000000] underline decoration-[#5D726A] underline-offset-4">
                        {src.name}
                      </span>
                      <ArrowRightIcon className="w-4 h-4 text-[#5D726A] shrink-0" />
                    </div>
                    <p className="mt-1.5 text-[14px] text-[#292823] leading-snug">
                      {src.detail}
                    </p>
                  </a>
                </li>
              ))}
            </ul>

            <p className="text-[14px] leading-relaxed text-[#292823] bg-[#FFF7D4] border border-[#5D726A] px-4 py-3">
              <strong className="font-semibold text-[#000000]">
                Veiledende informasjon:{" "}
              </strong>
              Innholdet er oppdatert etter gjeldende norske regler for 2026 og
              erstatter ikke individuell juridisk eller skattemessig rådgivning.
              Ved spesielle skatte- eller reguleringsspørsmål bør du alltid
              avklare direkte med Skatteetaten eller din kommune.
            </p>
          </section>

          {/* Related Pillar Guides (Hub & Spoke Internal Linking) */}
          {relatedGuides.length > 0 && (
            <section
              aria-label="Relaterte selgerguider"
              className="space-y-5 pt-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="kr-h3">Les også disse guidene for boligselgere</h2>
                <Link
                  href="/guider"
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#000000] underline decoration-[#5D726A] underline-offset-4"
                >
                  <ArrowLeftIcon className="w-4 h-4" />
                  <span>Tilbake til alle 6 guider</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedGuides.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/guider/${rel.slug}`}
                    className="bg-[#FFFFFF] border border-[#DCE2CF] hover:border-[#5D726A] hover:bg-[#EDF0E7]/40 p-5 flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div className="space-y-2">
                      <span className="text-[12px] font-semibold uppercase tracking-wide text-[#5D726A]">
                        {rel.categoryLabel}
                      </span>
                      <h3 className="text-[18px] font-serif text-[#000000] leading-snug">
                        {rel.titleNo}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#000000] underline decoration-[#5D726A] underline-offset-4">
                      <span>Les guiden om {rel.shortTitleNo.toLowerCase()}</span>
                      <ArrowRightIcon className="w-4 h-4 shrink-0" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    </>
  );
}
