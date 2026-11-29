import React from "react";
import Link from "next/link";
import {
  CityData,
  NORWAY_CITIES,
  NeighborhoodData,
  formatNok,
} from "@/data/norwayData";
import {
  calculatePropertyTax,
  MunicipalityTaxRule,
  NORWAY_MUNICIPALITIES_TAX,
} from "@/data/norwayToolsData";

function formatPctNo(value: number): string {
  return value.toFixed(1).replace(".", ",");
}

function LocalSellerGuidesCrossLinks({
  locationName,
  matchingMunicipality,
  matchingCity,
}: {
  locationName: string;
  matchingMunicipality?: MunicipalityTaxRule;
  matchingCity?: CityData;
}) {
  const guideLinks = [
    {
      href: "/guider/verdivurdering-og-e-takst",
      title: "Verdivurdering og E-takst (2026)",
      desc: `Forskjellen på nettpris, meglervurdering og offisiell E-takst i ${locationName}.`,
    },
    {
      href: "/guider/hva-koster-eiendomsmegler",
      title: "Hva koster eiendomsmegler i 2026?",
      desc: `Sammenlign provisjon, markedspakker og prutetips før boligsalg i ${locationName}.`,
    },
    {
      href: "/guider/skatt-ved-salg-av-bolig",
      title: "Skatt ved salg av bolig (22 % gevinstskatt)",
      desc: "Reglene for 12 av 24 måneders botid, eiertid og skattefritt boligsalg.",
    },
    {
      href: "/guider/skille-ut-og-selge-tomt",
      title: "Skille ut og selge tomt til utbygger",
      desc: `Vurder fradeling, regulering og tomteverdi per m² i ${locationName}.`,
    },
  ];

  return (
    <nav
      aria-label={`Relaterte selgerguider og verktøy for ${locationName}`}
      className="bg-[#FFFFFF] border border-[#DCE2CF] p-6 sm:p-8 space-y-4"
    >
      <div className="space-y-1">
        <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
          Videre lesning for boligselgere
        </p>
        <h3 className="kr-h3">
          Guider og kalkulatorer før du selger i {locationName}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {guideLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block p-4 bg-[#EDF0E7]/60 hover:bg-[#DCE2CF]/70 border border-[#DCE2CF] transition-colors"
          >
            <span className="block text-[15px] font-semibold text-[#000000] underline decoration-[#5D726A] underline-offset-4">
              {item.title}
            </span>
            <span className="mt-1 block text-[14px] leading-snug text-[#292823]">
              {item.desc}
            </span>
          </Link>
        ))}
      </div>

      <div className="pt-2 flex flex-wrap gap-2.5 border-t border-[#EDF0E7]">
        <Link
          href="/verktoy/eiendomsskatt"
          className="px-3.5 py-2 text-[14px] font-medium bg-[#EDF0E7] hover:bg-[#DCE2CF] text-[#000000] border border-[#DCE2CF] transition-colors"
        >
          Eiendomsskattkalkulator for norske kommuner (2026)
        </Link>
        {matchingMunicipality && (
          <Link
            href={`/verktoy/eiendomsskatt/${encodeURIComponent(
              matchingMunicipality.id
            )}`}
            className="px-3.5 py-2 text-[14px] font-medium bg-[#FFFFFF] hover:bg-[#DCE2CF]/50 text-[#000000] border border-[#5D726A] transition-colors"
          >
            Eiendomsskatt i {matchingMunicipality.name} 2026
          </Link>
        )}
        {matchingCity && (
          <Link
            href={`/boligpris/${encodeURIComponent(matchingCity.id)}`}
            className="px-3.5 py-2 text-[14px] font-medium bg-[#FFFFFF] hover:bg-[#DCE2CF]/50 text-[#000000] border border-[#5D726A] transition-colors"
          >
            Boligpriser per m² i {matchingCity.name} (2026)
          </Link>
        )}
      </div>
    </nav>
  );
}

export function LocalPriceSeoBrief({
  city,
  area,
}: {
  city: CityData;
  area?: NeighborhoodData;
}) {
  const avgHouse = Math.round(
    city.neighborhoods.reduce((s, n) => s + n.housePriceM2, 0) /
      city.neighborhoods.length
  );
  const avgLand = Math.round(
    city.neighborhoods.reduce((s, n) => s + n.landPriceM2, 0) /
      city.neighborhoods.length
  );
  const avgDays = Math.round(
    city.neighborhoods.reduce((s, n) => s + n.avgDaysToSell, 0) /
      city.neighborhoods.length
  );
  const avgYoy =
    city.neighborhoods.reduce((s, n) => s + n.yoyGrowthPct, 0) /
    city.neighborhoods.length;
  const sortedByPrice = [...city.neighborhoods].sort(
    (a, b) => b.housePriceM2 - a.housePriceM2
  );
  const highest = sortedByPrice[0];
  const lowest = sortedByPrice[sortedByPrice.length - 1];
  const fastest = [...city.neighborhoods].sort(
    (a, b) => a.avgDaysToSell - b.avgDaysToSell
  )[0];
  const matchingMunicipality = NORWAY_MUNICIPALITIES_TAX.find(
    (m) => m.id === city.id || m.cityMatchId === city.id
  );

  if (area) {
    const diffPct = Math.round(
      ((area.housePriceM2 - avgHouse) / avgHouse) * 100
    );
    const diffText =
      diffPct > 0
        ? `${diffPct} % over snittet i ${city.name}`
        : diffPct < 0
        ? `${Math.abs(diffPct)} % under snittet i ${city.name}`
        : `på nivå med snittet i ${city.name}`;
    const examples = [
      { label: "Leilighet (75 m² BRA-i)", value: area.housePriceM2 * 75 },
      {
        label: "Rekkehus / halvpart (120 m² BRA-i)",
        value: area.housePriceM2 * 120,
      },
      { label: "Enebolig (160 m² BRA-i)", value: area.housePriceM2 * 160 },
      { label: "Regulert boligtomt (850 m²)", value: area.landPriceM2 * 850 },
    ];
    const nearby = city.neighborhoods
      .filter((n) => n.id !== area.id)
      .slice(0, 6);

    return (
      <section
        aria-label={`Lokal markedsoversikt for ${area.name}, ${city.name}`}
        className="max-w-5xl mx-auto px-4 sm:px-6 pb-10 space-y-6"
      >
        <div className="bg-[#EDF0E7] border border-[#DCE2CF] p-6 sm:p-8 space-y-5">
          <aside
            aria-label={`Kort oppsummert om boligpriser i ${area.name}`}
            className="bg-[#FFFFFF] border border-[#DCE2CF] border-l-4 border-l-[#5D726A] p-5 space-y-1.5"
          >
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#5D726A]">
              Kort oppsummert · {area.name} ({city.name}) 2026
            </p>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#292823]">
              I {area.name} ({city.name}) ligger veiledende boligpris på{" "}
              <strong className="text-[#000000] tabular-nums">
                {formatNok(area.housePriceM2)}/m²
              </strong>{" "}
              (BRA-i) i 2026, som er{" "}
              <strong className="text-[#000000]">{diffText}</strong>. Regulert
              boligtomt omsettes veiledende rundt{" "}
              <strong className="text-[#000000] tabular-nums">
                {formatNok(area.landPriceM2)}/m²
              </strong>
              . Gjennomsnittlig salgstid er{" "}
              <strong className="text-[#000000] tabular-nums">
                {area.avgDaysToSell} dager
              </strong>
              , med{" "}
              <strong className="text-[#000000] tabular-nums">
                +{formatPctNo(area.yoyGrowthPct)} %
              </strong>{" "}
              estimert årsvekst og etterspørsel{" "}
              <strong className="text-[#000000] tabular-nums">
                {area.buyerDemandScore}/100
              </strong>{" "}
              (SSB og Eiendom Norge).
            </p>
          </aside>

          <div className="space-y-2">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
              Lokal markedsanalyse 2026 · {city.name} ({city.regionNo})
            </p>
            <h2 className="kr-h2-serif">
              Boligmarkedet i {area.name}: Pris per m², salgstid og
              verdivurdering
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#292823]">
              Sammenlignet med bysnittet i {city.name} på{" "}
              <strong className="text-[#000000] tabular-nums">
                {formatNok(avgHouse)}/m²
              </strong>{" "}
              (salgstid{" "}
              <span className="tabular-nums">{avgDays} dager</span>), plasserer{" "}
              {area.name} seg i et tydelig prissegment der boligtype, solforhold
              og teknisk standard (tilstandsgrader TG2/TG3) ofte flytter
              sluttprisen 15–25 % over eller under snittet. Tallene under viser
              veiledende nivåer for typiske boligstørrelser i området før lokal
              befaring og verdivurdering.
            </p>
          </div>

          <div className="overflow-x-auto bg-[#FFFFFF] border border-[#DCE2CF]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE2CF] bg-[#F8FAF9]">
                  <th className="py-3 px-4 text-[14px] font-semibold text-[#000000]">
                    Eksempelbolig / tomt i {area.name}
                  </th>
                  <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                    Veiledende verdi (2026)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0E7]">
                {examples.map((ex) => (
                  <tr key={ex.label}>
                    <td className="py-3 px-4 text-[15px] text-[#292823]">
                      {ex.label}
                    </td>
                    <td className="py-3 px-4 text-[15px] font-semibold text-[#000000] text-right tabular-nums">
                      {formatNok(ex.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/koble-til-megler?source=local-area&city=${encodeURIComponent(
                city.id
              )}&area=${encodeURIComponent(area.id)}`}
              className="min-h-[52px] inline-flex items-center justify-center px-6 py-3 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] font-medium transition-colors"
            >
              Få gratis lokal verdivurdering i {area.name}
            </Link>
            <Link
              href="/verktoy/netto-utbetalt"
              className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
            >
              Beregn netto utbetalt etter salg
            </Link>
            <Link
              href="/verktoy/meglerkostnad"
              className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
            >
              Sjekk meglerkostnad i {city.name}
            </Link>
          </div>
        </div>

        <LocalSellerGuidesCrossLinks
          locationName={`${area.name}, ${city.name}`}
          matchingMunicipality={matchingMunicipality}
        />

        <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-6 sm:p-8 space-y-4">
          <h2 className="kr-h3">
            Vanlige spørsmål om boligsalg i {area.name}
          </h2>
          <dl className="space-y-4 divide-y divide-[#EDF0E7]">
            <div className="pt-1">
              <dt className="text-[17px] font-semibold text-[#000000]">
                Hva er gjennomsnittlig kvadratmeterpris i {area.name} i 2026?
              </dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
                Veiledende snittpris for bolig i {area.name} er{" "}
                <span className="tabular-nums">
                  {formatNok(area.housePriceM2)}/m²
                </span>{" "}
                ({diffText}), mens regulert tomt ligger på ca.{" "}
                <span className="tabular-nums">
                  {formatNok(area.landPriceM2)}/m²
                </span>
                . Faktisk salgspris avhenger av solforhold, standard,
                tilstandsgrader (TG) og beliggenhet i gaten.
              </dd>
            </div>
            <div className="pt-4">
              <dt className="text-[17px] font-semibold text-[#000000]">
                Hvor raskt selges boliger i {area.name}?
              </dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
                Gjennomsnittlig omsetningstid er rundt{" "}
                <span className="tabular-nums">{area.avgDaysToSell} dager</span>
                , sammenlignet med{" "}
                <span className="tabular-nums">{avgDays} dager</span> for{" "}
                {city.name} samlet.
              </dd>
            </div>
            <div className="pt-4">
              <dt className="text-[17px] font-semibold text-[#000000]">
                Hvordan får jeg en presis verdivurdering i {area.name}?
              </dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
                En lokal eiendomsmegler som kjenner salgene i {area.name} gir en
                uforpliktende befaring og verdivurdering tilpasset boligens faktiske
                stand og kjøpergruppen i området.
              </dd>
            </div>
          </dl>

          {nearby.length > 0 && (
            <div className="pt-4 border-t border-[#EDF0E7] space-y-2">
              <h3 className="text-[14px] font-semibold uppercase tracking-wide text-[#5D726A]">
                Sammenlign nærliggende områder i {city.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <Link
                    key={n.id}
                    href={`/boligpris/${encodeURIComponent(
                      city.id
                    )}/${encodeURIComponent(n.id)}`}
                    className="px-3 py-1.5 text-[14px] bg-[#EDF0E7] hover:bg-[#DCE2CF] text-[#000000] border border-[#DCE2CF] transition-colors tabular-nums"
                  >
                    {n.name}: {formatNok(n.housePriceM2)}/m²
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={`Boligpriser per bydel i ${city.name}`}
      className="max-w-5xl mx-auto px-4 sm:px-6 pb-10 space-y-6"
    >
      <div className="bg-[#EDF0E7] border border-[#DCE2CF] p-6 sm:p-8 space-y-5">
        <aside
          aria-label={`Kort oppsummert om boligpriser i ${city.name}`}
          className="bg-[#FFFFFF] border border-[#DCE2CF] border-l-4 border-l-[#5D726A] p-5 space-y-1.5"
        >
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#5D726A]">
            Kort oppsummert · {city.name} 2026
          </p>
          <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#292823]">
            I {city.name} ({city.regionNo}) er veiledende snittpris for bolig{" "}
            <strong className="text-[#000000] tabular-nums">
              {formatNok(avgHouse)}/m²
            </strong>{" "}
            (BRA-i) og{" "}
            <strong className="text-[#000000] tabular-nums">
              {formatNok(avgLand)}/m²
            </strong>{" "}
            for regulert tomt i 2026. Blant {city.neighborhoods.length} bydeler
            spenner prisene fra{" "}
            <strong className="text-[#000000] tabular-nums">
              {formatNok(lowest.housePriceM2)}/m²
            </strong>{" "}
            ({lowest.name}) til{" "}
            <strong className="text-[#000000] tabular-nums">
              {formatNok(highest.housePriceM2)}/m²
            </strong>{" "}
            ({highest.name}), med{" "}
            <strong className="text-[#000000] tabular-nums">
              {avgDays} dager
            </strong>{" "}
            salgstid og{" "}
            <strong className="text-[#000000] tabular-nums">
              +{formatPctNo(avgYoy)} %
            </strong>{" "}
            årsvekst (SSB og Eiendom Norge).
          </p>
        </aside>

        <div className="space-y-2">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
            Bydelsoversikt 2026 · {city.regionNo}
          </p>
          <h2 className="kr-h2-serif">
            Alle bydeler i {city.name}: Kvadratmeterpris, tomtepris og salgstid
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#292823]">
            Høyeste prisnivå i {city.name} ligger i{" "}
            <strong className="text-[#000000]">{highest.name}</strong> (
            <span className="tabular-nums">
              {formatNok(highest.housePriceM2)}/m²
            </span>
            ), mens raskeste omsetning er i{" "}
            <strong className="text-[#000000]">{fastest.name}</strong> (
            <span className="tabular-nums">{fastest.avgDaysToSell} dager</span>
            ). Velg din bydel i tabellen under for å se eksempelverdier for
            leilighet, rekkehus, enebolig og regulert tomt.
          </p>
        </div>

        <div className="overflow-x-auto bg-[#FFFFFF] border border-[#DCE2CF]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DCE2CF] bg-[#F8FAF9]">
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000]">
                  Bydel / område
                </th>
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                  Bolig kr/m²
                </th>
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                  Tomt kr/m²
                </th>
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                  Salgstid
                </th>
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                  Prisvekst
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF0E7]">
              {sortedByPrice.map((n) => (
                <tr key={n.id} className="hover:bg-[#EDF0E7]/40">
                  <td className="py-3 px-4 text-[15px] font-medium">
                    <Link
                      href={`/boligpris/${encodeURIComponent(
                        city.id
                      )}/${encodeURIComponent(n.id)}`}
                      className="text-[#000000] underline decoration-[#5D726A] underline-offset-4 hover:text-[#5D726A]"
                    >
                      {n.name}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-[15px] font-semibold text-[#000000] text-right tabular-nums">
                    {formatNok(n.housePriceM2)}
                  </td>
                  <td className="py-3 px-4 text-[15px] text-[#292823] text-right tabular-nums">
                    {formatNok(n.landPriceM2)}
                  </td>
                  <td className="py-3 px-4 text-[15px] text-[#292823] text-right tabular-nums">
                    {n.avgDaysToSell} dager
                  </td>
                  <td className="py-3 px-4 text-[15px] text-[#292823] text-right tabular-nums">
                    +{formatPctNo(n.yoyGrowthPct)} %
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href={`/koble-til-megler?source=local-city&city=${encodeURIComponent(
              city.id
            )}`}
            className="min-h-[52px] inline-flex items-center justify-center px-6 py-3 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] font-medium transition-colors"
          >
            Få uforpliktende verdivurdering i {city.name}
          </Link>
          <Link
            href="/verktoy/netto-utbetalt"
            className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
          >
            Beregn netto etter boligsalg
          </Link>
        </div>
      </div>

      <LocalSellerGuidesCrossLinks
        locationName={city.name}
        matchingMunicipality={matchingMunicipality}
      />

      <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-6 sm:p-8 space-y-4">
        <h2 className="kr-h3">
          Vanlige spørsmål om boligpriser i {city.name}
        </h2>
        <dl className="space-y-4 divide-y divide-[#EDF0E7]">
          <div className="pt-1">
            <dt className="text-[17px] font-semibold text-[#000000]">
              Hva er gjennomsnittlig boligpris per m² i {city.name} i 2026?
            </dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
              Snittprisen for bolig i {city.name} på tvers av{" "}
              {city.neighborhoods.length} bydeler er ca.{" "}
              <span className="tabular-nums">{formatNok(avgHouse)}/m²</span>{" "}
              (BRA-i), fra{" "}
              <span className="tabular-nums">
                {formatNok(lowest.housePriceM2)}/m²
              </span>{" "}
              i {lowest.name} til{" "}
              <span className="tabular-nums">
                {formatNok(highest.housePriceM2)}/m²
              </span>{" "}
              i {highest.name}.
            </dd>
          </div>
          <div className="pt-4">
            <dt className="text-[17px] font-semibold text-[#000000]">
              Hvor lang tid tar et boligsalg i {city.name}?
            </dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
              Gjennomsnittlig salgstid i {city.name} ligger rundt{" "}
              <span className="tabular-nums">{avgDays} dager</span>, men
              varierer etter bydel, boligtype, prissetting og lokal
              etterspørsel.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function MunicipalityTaxSeoBrief({
  rule,
}: {
  rule: MunicipalityTaxRule;
}) {
  const sampleValues = [4_000_000, 6_000_000, 8_500_000, 12_000_000];
  const taxFreeThreshold =
    rule.hasResidentialTax && rule.bunnfradragHome > 0
      ? Math.round(rule.bunnfradragHome / (1 - rule.reductionFactor))
      : 0;
  const promilleNo = rule.promilleHome.toFixed(2).replace(".", ",");
  const sample60 = calculatePropertyTax(rule, 6_000_000, "home");
  const sample85 = calculatePropertyTax(rule, 8_500_000, "home");
  const siblings = NORWAY_MUNICIPALITIES_TAX.filter(
    (m) => m.id !== rule.id
  ).slice(0, 8);
  const matchingCity = NORWAY_CITIES.find(
    (c) => c.id === rule.cityMatchId || c.id === rule.id
  );

  return (
    <section
      aria-label={`Eiendomsskatt tabell for ${rule.name} 2026`}
      className="max-w-5xl mx-auto px-4 sm:px-6 pb-10 space-y-6"
    >
      <div className="bg-[#EDF0E7] border border-[#DCE2CF] p-6 sm:p-8 space-y-5">
        <aside
          aria-label={`Kort oppsummert om eiendomsskatt i ${rule.name} 2026`}
          className="bg-[#FFFFFF] border border-[#DCE2CF] border-l-4 border-l-[#5D726A] p-5 space-y-1.5"
        >
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#5D726A]">
            Kort oppsummert · Eiendomsskatt {rule.name} 2026
          </p>
          <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#292823]">
            {rule.hasResidentialTax ? (
              rule.bunnfradragHome > 0 ? (
                <>
                  I {rule.name} kommune ({rule.countyNo}) er eiendomsskatten på
                  bolig{" "}
                  <strong className="text-[#000000] tabular-nums">
                    {promilleNo} promille
                  </strong>{" "}
                  i 2026, med 30 % lovbestemt reduksjonsfaktor og{" "}
                  <strong className="text-[#000000] tabular-nums">
                    {formatNok(rule.bunnfradragHome)}
                  </strong>{" "}
                  i bunnfradrag per boenhet. Boliger under ca.{" "}
                  <strong className="text-[#000000] tabular-nums">
                    {formatNok(taxFreeThreshold)}
                  </strong>{" "}
                  betaler 0 kr, mens en bolig verdt{" "}
                  <span className="tabular-nums">8 500 000 kr</span> får ca.{" "}
                  <strong className="text-[#000000] tabular-nums">
                    {formatNok(sample85.annualTax)}
                  </strong>{" "}
                  i årlig skatt (kommunebudsjett 2026).
                </>
              ) : (
                <>
                  I {rule.name} kommune ({rule.countyNo}) er eiendomsskatten på
                  bolig og fritidsbolig{" "}
                  <strong className="text-[#000000] tabular-nums">
                    {promilleNo} promille
                  </strong>{" "}
                  i 2026, med 30 % lovbestemt reduksjonsfaktor og{" "}
                  <strong className="text-[#000000]">0 kr i bunnfradrag</strong>
                  . Skatten beregnes fra første krone av skattegrunnlaget (70 %
                  av markedsverdi). En bolig verdt{" "}
                  <span className="tabular-nums">6 000 000 kr</span> gir ca.{" "}
                  <strong className="text-[#000000] tabular-nums">
                    {formatNok(sample60.annualTax)}
                  </strong>{" "}
                  i årlig skatt.
                </>
              )
            ) : (
              <>
                I {rule.name} kommune ({rule.countyNo}) er eiendomsskatten på
                bolig og fritidsbolig{" "}
                <strong className="text-[#000000]">0 kr i 2026</strong>.
                Kommunen krever ikke inn kommunal eiendomsskatt på vanlig
                boligeiendom, uavhengig av markedsverdi. Ved salg av bolig i{" "}
                {rule.name} gjelder likevel statlige regler for 22 %
                gevinstskatt ved manglende botid samt kommunale gebyrer i
                salgsoppgaven.
              </>
            )}
          </p>
        </aside>

        <div className="space-y-2">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
            Kommunale skattesatser 2026 · {rule.countyNo}
          </p>
          <h2 className="kr-h2-serif">
            Slik beregnes eiendomsskatt i {rule.name} i 2026
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#292823]">
            {rule.hasResidentialTax ? (
              <>
                Etter eigedomsskattelova reduseres boligens anslåtte
                markedsverdi alltid med en{" "}
                <strong className="text-[#000000]">
                  obligatorisk 30 % reduksjonsfaktor
                </strong>{" "}
                slik at maksimalt skattegrunnlag er 70 %. Deretter trekkes
                kommunens eventuelle bunnfradrag fra før satsen på{" "}
                <strong className="text-[#000000] tabular-nums">
                  {promilleNo} ‰
                </strong>{" "}
                beregnes. {rule.noteNo}
              </>
            ) : (
              <>
                {rule.noteNo} Boligeiere i {rule.name} trenger derfor ikke sette
                av midler til kommunal eiendomsskatt i 2026, men bør likevel
                dokumentere kommunale avgifter og felleskostnader korrekt før et
                eventuelt salg.
              </>
            )}
          </p>
        </div>

        <div className="overflow-x-auto bg-[#FFFFFF] border border-[#DCE2CF]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DCE2CF] bg-[#F8FAF9]">
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000]">
                  Estimert boligverdi
                </th>
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                  Skattegrunnlag (70 %)
                </th>
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                  Årlig skatt (2026)
                </th>
                <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                  Per måned
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF0E7]">
              {sampleValues.map((val) => {
                const res = calculatePropertyTax(rule, val, "home");
                return (
                  <tr key={val}>
                    <td className="py-3 px-4 text-[15px] font-medium text-[#000000] tabular-nums">
                      {formatNok(val)}
                    </td>
                    <td className="py-3 px-4 text-[15px] text-[#292823] text-right tabular-nums">
                      {formatNok(res.reducedValue)}
                    </td>
                    <td className="py-3 px-4 text-[15px] font-semibold text-[#000000] text-right tabular-nums">
                      {formatNok(res.annualTax)}
                    </td>
                    <td className="py-3 px-4 text-[15px] text-[#292823] text-right tabular-nums">
                      {formatNok(Math.round(res.annualTax / 12))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href={`/koble-til-megler?source=property-tax&municipality=${encodeURIComponent(
              rule.id
            )}${matchingCity ? `&city=${encodeURIComponent(matchingCity.id)}` : ""}`}
            className="min-h-[52px] inline-flex items-center justify-center px-6 py-3 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] font-medium transition-colors"
          >
            Få fersk verdivurdering i {rule.name}
          </Link>
          <Link
            href="/verktoy/gevinstskatt"
            className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
          >
            Beregn gevinstskatt ved salg
          </Link>
        </div>

        <div className="pt-4 border-t border-[#DCE2CF] space-y-2">
          <h3 className="text-[14px] font-semibold uppercase tracking-wide text-[#5D726A]">
            Sjekk eiendomsskatt i andre norske kommuner
          </h3>
          <div className="flex flex-wrap gap-2">
            {siblings.map((m) => (
              <Link
                key={m.id}
                href={`/verktoy/eiendomsskatt/${encodeURIComponent(m.id)}`}
                className="px-3 py-1.5 text-[14px] bg-[#FFFFFF] hover:bg-[#DCE2CF]/60 text-[#000000] border border-[#DCE2CF] transition-colors"
              >
                {m.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <LocalSellerGuidesCrossLinks
        locationName={rule.name}
        matchingCity={matchingCity}
      />

      <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-6 sm:p-8 space-y-4">
        <h2 className="kr-h3">
          Vanlige spørsmål om eiendomsskatt i {rule.name}
        </h2>
        <dl className="space-y-4 divide-y divide-[#EDF0E7]">
          <div className="pt-1">
            <dt className="text-[17px] font-semibold text-[#000000]">
              Har {rule.name} kommune eiendomsskatt på bolig i 2026?
            </dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
              {rule.hasResidentialTax
                ? `Ja, ${rule.name} krever inn ${promilleNo} promille eiendomsskatt på bolig i 2026${
                    rule.bunnfradragHome > 0
                      ? ` med et bunnfradrag på ${formatNok(
                          rule.bunnfradragHome
                        )} etter 30 % lovbestemt reduksjonsfaktor.`
                      : " uten bunnfradrag etter 30 % lovbestemt reduksjonsfaktor."
                  }`
                : `Nei, ${rule.name} kommune har ikke eiendomsskatt på bolig og fritidsbolig i 2026.`}
            </dd>
          </div>
          <div className="pt-4">
            <dt className="text-[17px] font-semibold text-[#000000]">
              Når må man betale eiendomsskatt på bolig i {rule.name}?
            </dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
              {!rule.hasResidentialTax
                ? `Boligeiere i ${rule.name} betaler 0 kr i kommunal eiendomsskatt på bolig i 2026.`
                : taxFreeThreshold > 0
                ? `Med ${formatNok(
                    rule.bunnfradragHome
                  )} i bunnfradrag og 30 % reduksjonsfaktor betaler man først eiendomsskatt når boligens markedsverdi overstiger ca. ${formatNok(
                    taxFreeThreshold
                  )}.`
                : `${rule.name} har ikke bunnfradrag på bolig, slik at eiendomsskatt beregnes fra første krone av skattegrunnlaget (70 % av markedsverdi).`}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
