import type { Metadata } from "next";
import Link from "next/link";
import {
  buildBreadcrumbJsonLd,
  DEFAULT_OG_IMAGES,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";
import { TOOL_CATALOG } from "@/data/norwayToolsData";
import { NORWAY_GUIDES } from "@/data/norwayGuidesData";
import { ArrowRightIcon, CheckMarkIcon, ShieldCheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Om VurderBoligen — Metodikk, kilder & redaksjonelle prinsipper",
  description:
    "Les hvordan VurderBoligen beregner boligpriser, eiendomsskatt og salgskostnader fra offisielle norske kilder (SSB, Kartverket, Skatteetaten og Eiendom Norge).",
  alternates: { canonical: `${SITE_URL}/om-oss` },
  openGraph: {
    title: "Om VurderBoligen — Metodikk, kilder & redaksjonelle prinsipper",
    description:
      "Slik jobber VurderBoligen med datagrunnlag, uavhengige boligkalkulatorer, kommersiell åpenhet og personvern i Norge.",
    url: `${SITE_URL}/om-oss`,
    siteName: "VurderBoligen",
    locale: "nb_NO",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Om VurderBoligen — Metodikk & kilder",
    description:
      "Åpenhet om kilder, beregningsmetodikk og hvordan gratis meglerkobling fungerer i Norge.",
    images: [OG_IMAGE_URL],
  },
};

const OFFICIAL_SOURCES = [
  {
    name: "Statistisk sentralbyrå (SSB)",
    detail:
      "Boligprisindeksen (tabell 14310), kommunal KOSTRA-eiendomsskatt og konsumprisindeksen (KPI) for festeavgift.",
    url: "https://www.ssb.no/priser-og-prisindekser/boligpriser-og-boligprisindekser",
  },
  {
    name: "Eiendom Norge",
    detail:
      "Månedlig boligprisstatistikk, prisvekst, omsetningstid per by/region og bransjestandard for E-takst.",
    url: "https://eiendomnorge.no/boligprisstatistikk/",
  },
  {
    name: "Skatteetaten",
    detail:
      "Regler for skattefritt boligsalg (12/24 mnd.), hyttesalg (5/8 år), 22 % gevinstskatt, formuesverdi og dokumentavgift.",
    url: "https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/bolig-og-eiendeler/bolig-eiendom-tomt/salg/",
  },
  {
    name: "Kartverket",
    detail:
      "Offentlig grunnbok, 2,5 % dokumentavgift, tinglysingsgebyr (545 kr per dokument i 2026) og pantattest (260 kr).",
    url: "https://www.kartverket.no/eiendom/tinglysing/tinglysingsgebyr",
  },
  {
    name: "Lovdata",
    detail:
      "Gjeldende norsk lovverk: Skatteloven, Avhendingslova, Eigedomsskattelova, Tomtefesteloven, Eiendomsmeglingsloven og Arveloven.",
    url: "https://lovdata.no/",
  },
  {
    name: "Forbrukerrådet & Enova",
    detail:
      "Forbrukerveiledning for valg av eiendomsmegler, boligselgerforsikring og oppdaterte 2026-støttesatser for energitiltak.",
    url: "https://www.forbrukerradet.no/forside/bolig/selge-bolig/",
  },
];

export default function OmOssPage() {
  const canonical = `${SITE_URL}/om-oss`;
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Forside", url: `${SITE_URL}/` },
      { name: "Om oss", url: canonical },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "Om VurderBoligen — Metodikk, kilder og redaksjonelle prinsipper",
      url: canonical,
      inLanguage: "nb",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      dateModified: "2026-12-17T08:00:00Z",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-[#FFFFFF] text-[#292823]">
        <section className="bg-[#EDF0E7] border-b border-[#DCE2CF]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-5">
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
                  Om VurderBoligen
                </li>
              </ol>
            </nav>

            <div className="space-y-3">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
                Redaksjonelle prinsipper og datagrunnlag
              </p>
              <h1 className="kr-h1">
                Om VurderBoligen — Tall, metode og åpenhet for norske boligselgere
              </h1>
              <p className="kr-body-lg">
                VurderBoligen er bygget for bolig- og hytteeiere i Norge som vil ta
                trygge beslutninger basert på åpne tall — før de signerer med en
                eiendomsmegler eller starter oppussing.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
          {/* Mission & Commercial Transparency */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#EDF0E7] border border-[#DCE2CF] p-6 space-y-3">
              <h2 className="kr-h3">Hvorfor vi laget VurderBoligen</h2>
              <p className="text-[16px] leading-relaxed text-[#292823]">
                Å selge bolig, fritidsbolig eller dødsbo innebærer store verdier og
                kompliserte regler for botid, gevinstskatt, meglerhonorar,
                eiendomsskatt og tomtefeste. Vi samler{" "}
                <strong className="text-[#000000]">
                  {TOOL_CATALOG.length} gratis kalkulatorer
                </strong>{" "}
                og{" "}
                <strong className="text-[#000000]">
                  {NORWAY_GUIDES.length} fagguider
                </strong>{" "}
                på ett sted — uten innlogging, betalingsmur eller unødvendig sjargong.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#5D726A] p-6 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheckIcon className="w-5 h-5 text-[#5D726A] shrink-0" />
                <h2 className="kr-h3">Åpenhet om finansiering</h2>
              </div>
              <p className="text-[16px] leading-relaxed text-[#292823]">
                Alle kalkulatorer, guider og forespørsler om lokal verdivurdering er{" "}
                <strong className="text-[#000000]">100 % gratis for selgere</strong>.
                Tjenesten finansieres gjennom samarbeid med lokale eiendomsmeglere når
                du selv velger å be om uforpliktende verdivurdering. Beregningene i
                kalkulatorene styres utelukkende av offentlige satser og uavhengige
                markedsdata — aldri av meglerkjeder.
              </p>
            </div>
          </section>

          {/* Editorial & Calculation Methodology */}
          <section className="space-y-4">
            <h2 className="kr-h2-serif">
              Slik kvalitetssikrer vi tall, skatteregler og kalkulatorer
            </h2>
            <p className="text-[17px] leading-relaxed text-[#292823]">
              Hver kalkulator og fagguide på VurderBoligen oppgir tydelig
              referanseår, beregningsformel, forutsetninger og direkte lenker til
              primærkildene. Vi skiller alltid mellom lovbestemte satser (som 22 %
              gevinstskatt, 2,5 % dokumentavgift, 545 kr tinglysingsgebyr og
              kommunale eiendomsskattesatser) og veiledende markedsintervaller (som
              bydelssnitt per m² og håndverkerpriser).
            </p>
            <ul className="bg-[#EDF0E7]/60 border border-[#DCE2CF] p-6 space-y-3">
              <li className="flex items-start gap-3 text-[16px] leading-relaxed">
                <CheckMarkIcon className="w-5 h-5 text-[#5D726A] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#000000]">Primærkilder først:</strong> Alle
                  skatte-, gebyr- og lovregler verifiseres direkte mot Skatteetaten,
                  Kartverket, Lovdata og kommunale budsjettvedtak.
                </span>
              </li>
              <li className="flex items-start gap-3 text-[16px] leading-relaxed">
                <CheckMarkIcon className="w-5 h-5 text-[#5D726A] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#000000]">Tydelige begrensninger:</strong>{" "}
                  Veiledende kvadratmeterpriser erstatter aldri en fysisk befaring eller
                  offisiell E-takst. Vi opplyser alltid om typisk lokal prisvariasjon
                  (±15–25 %) ut fra solforhold, standard og tilstandsgrader (TG).
                </span>
              </li>
              <li className="flex items-start gap-3 text-[16px] leading-relaxed">
                <CheckMarkIcon className="w-5 h-5 text-[#5D726A] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#000000]">Løpende oppdatering:</strong>{" "}
                  Satser for eiendomsskatt, tinglysing, Enova og KPI-regulerte
                  tomtefestegrenser gjennomgås ved årsskiftet og ved regelendringer.
                </span>
              </li>
            </ul>
          </section>

          {/* Official Sources */}
          <section className="space-y-4">
            <h2 className="kr-h2-serif">Offisielle kilder vi bygger på (2026)</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OFFICIAL_SOURCES.map((src) => (
                <li key={src.name}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full bg-[#FFFFFF] border border-[#BFBFBD] hover:border-[#5D726A] p-4 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-semibold text-[#000000] underline decoration-[#5D726A] underline-offset-4">
                        {src.name}
                      </span>
                      <ArrowRightIcon className="w-4 h-4 text-[#5D726A] shrink-0" />
                    </div>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#292823]">
                      {src.detail}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Corrections & Contact */}
          <section className="bg-[#EDF0E7] border border-[#DCE2CF] p-6 sm:p-8 space-y-4">
            <h2 className="kr-h3">Spørsmål, innspill eller feilretting?</h2>
            <p className="text-[16px] leading-relaxed text-[#292823]">
              Har du oppdaget en endret kommunal sats, et spørsmål om beregningene
              våre eller spørsmål om personvern og sletting av opplysninger? Ta gjerne
              kontakt — vi retter dokumenterte avvik fortløpende.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/kontakt"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] font-medium transition-colors"
              >
                <span>Kontakt redaksjonen</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/verktoy"
                className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
              >
                Utforsk alle {TOOL_CATALOG.length} kalkulatorer
              </Link>
              <Link
                href="/personvern"
                className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#BFBFBD] hover:border-[#5D726A] text-[#000000] text-[15px] font-medium transition-colors"
              >
                Personvern & GDPR
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
