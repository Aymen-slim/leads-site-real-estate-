import { PriceEvidence } from "@/components/PriceEvidence";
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
      href: "/guider/selge-hytte-og-fritidsbolig",
      title: "Selge hytte og fritidsbolig (2026)",
      desc: "Regler for 5/8-års skattefritak, e-takst, sesongtiming og hyttesalg i Norge.",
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
        ? `${diffPct} % over snittet av områdeanslagene i ${city.name}`
        : diffPct < 0
        ? `${Math.abs(diffPct)} % under snittet av områdeanslagene i ${city.name}`
        : `på nivå med snittet i ${city.name}`;
    const priceRank = sortedByPrice.findIndex((n) => n.id === area.id) + 1;
    const sortedBySpeed = [...city.neighborhoods].sort(
      (a, b) => a.avgDaysToSell - b.avgDaysToSell
    );
    const speedRank = sortedBySpeed.findIndex((n) => n.id === area.id) + 1;
    const round10k = (n: number) => Math.round(n / 10_000) * 10_000;
    const examples = [
      { label: "Leilighet (75 m² BRA-i)", value: area.housePriceM2 * 75 },
      {
        label: "Rekkehus / halvpart (120 m² BRA-i)",
        value: area.housePriceM2 * 120,
      },
      { label: "Enebolig (160 m² BRA-i)", value: area.housePriceM2 * 160 },
      { label: "Stor enebolig (200 m² BRA-i)", value: area.housePriceM2 * 200 },
    ];
    // Pick closest higher-priced and lower-priced peer districts in the same city for unique comparison
    const peerNeighborhoods = sortedByPrice.filter((n) => n.id !== area.id);
    const idxInSorted = sortedByPrice.findIndex((n) => n.id === area.id);
    const comparisonPeers = [
      sortedByPrice[idxInSorted - 1],
      sortedByPrice[idxInSorted + 1],
      sortedByPrice[idxInSorted - 2],
      sortedByPrice[idxInSorted + 2],
    ]
      .filter((n): n is NeighborhoodData => Boolean(n && n.id !== area.id))
      .slice(0, 3);
    const nearby = peerNeighborhoods.slice(0, 6);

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
                {`${formatNok(area.housePriceM2)}/m²`}
              </strong>{" "}
              (BRA-i) i 2026 —{" "}
              <strong className="text-[#000000]">
                nr. {priceRank} av {city.neighborhoods.length}
              </strong>{" "}
              områder i {city.name} og{" "}
              <strong className="text-[#000000]">{diffText}</strong>.
              Anslått salgstid er{" "}
              <strong className="text-[#000000] tabular-nums">
                {area.avgDaysToSell} dager
              </strong>{" "}
              (nr. {speedRank} blant områdene vi dekker), med{" "}
              <strong className="text-[#000000] tabular-nums">
                {area.yoyGrowthPct > 0 ? "+" : ""}{formatPctNo(area.yoyGrowthPct)} %
              </strong>{" "}
              årsvekst og etterspørselsscore{" "}
              <strong className="text-[#000000] tabular-nums">
                {`${area.buyerDemandScore}/100`}
              </strong>{" "}
              i vår modell. Tallene gjelder anslag for området. Se{" "}
              <Link className="underline underline-offset-4" href={`/boligpris/${city.id}#boligtyper`}>SSBs salgstall for {city.name} kommune</Link>{" "}for å sammenligne boligtyper.
            </p>
          </aside>

          <div className="space-y-2">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
              Lokal markedsanalyse 2026 · {city.name} ({city.regionNo})
            </p>
            <h2 className="kr-h2-serif">
              Boligmarkedet i {area.name}: Pris per m², prisspenn og salgstid
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#292823]">
              Med{" "}
              <strong className="text-[#000000] tabular-nums">
                {`${formatNok(area.housePriceM2)}/m²`}
              </strong>{" "}
              mot snittet av områdeanslagene i {city.name} på{" "}
              <strong className="text-[#000000] tabular-nums">
                {`${formatNok(avgHouse)}/m²`}
              </strong>{" "}
              (salgstid{" "}
              <span className="tabular-nums">{avgDays} dager</span>), skiller{" "}
              {area.name} seg ut med en{" "}
              {area.avgDaysToSell < avgDays
                ? `raskere omsetningstid (${avgDays - area.avgDaysToSell} dager kortere enn snittet i ${city.name})`
                : area.avgDaysToSell > avgDays
                ? `noe lengre omsetningstid (+${area.avgDaysToSell - avgDays} dager over snittet av områdeanslagene i ${city.name})`
                : `omsetningstid på linje med snittet i ${city.name}`}.
              {" "}Tabellen under viser både midtpunkt og et illustrativt spenn (±15 %)
              avhengig av standard, solforhold og tilstandsgrader (TG2/TG3).
            </p>
          </div>

          <div className="overflow-x-auto bg-[#FFFFFF] border border-[#DCE2CF]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE2CF] bg-[#F8FAF9]">
                  <th className="py-3 px-4 text-[14px] font-semibold text-[#000000]">
                    Eksempelbolig i {area.name}
                  </th>
                  <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                    Typisk spenn (±15 %)
                  </th>
                  <th className="py-3 px-4 text-[14px] font-semibold text-[#000000] text-right">
                    Veiledende snitt (2026)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0E7]">
                {examples.map((ex) => (
                  <tr key={ex.label}>
                    <td className="py-3 px-4 text-[15px] text-[#292823]">
                      {ex.label}
                    </td>
                    <td className="py-3 px-4 text-[14px] text-[#5D726A] text-right tabular-nums">
                      {`${formatNok(round10k(ex.value * 0.85))} – ${formatNok(
                        round10k(ex.value * 1.15)
                      )}`}
                    </td>
                    <td className="py-3 px-4 text-[15px] font-semibold text-[#000000] text-right tabular-nums">
                      {formatNok(ex.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {comparisonPeers.length > 0 && (
            <div className="overflow-x-auto bg-[#FFFFFF] border border-[#DCE2CF]">
              <table className="w-full text-left border-collapse">
                <caption className="text-left px-4 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-[#5D726A] bg-[#F8FAF9] border-b border-[#DCE2CF]">
                  Slik ligger {area.name} mot nærmeste prissegment i {city.name}
                </caption>
                <thead>
                  <tr className="border-b border-[#DCE2CF] bg-[#FFFFFF]">
                    <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000]">
                      Bydel / område
                    </th>
                    <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000] text-right">
                      Pris/m²
                    </th>
                    <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000] text-right">
                      Forskjell mot {area.name}
                    </th>
                    <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000] text-right">
                      Salgstid
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF0E7]">
                  {comparisonPeers.map((peer) => {
                    const delta = peer.housePriceM2 - area.housePriceM2;
                    return (
                      <tr key={peer.id} className="hover:bg-[#EDF0E7]/40">
                        <td className="py-2.5 px-4 text-[15px] font-medium">
                          <Link
                            href={`/boligpris/${encodeURIComponent(
                              city.id
                            )}/${encodeURIComponent(peer.id)}`}
                            className="text-[#000000] underline decoration-[#5D726A] underline-offset-4 hover:text-[#5D726A]"
                          >
                            {peer.name}
                          </Link>
                        </td>
                        <td className="py-2.5 px-4 text-[15px] font-semibold text-[#000000] text-right tabular-nums">
                          {`${formatNok(peer.housePriceM2)}/m²`}
                        </td>
                        <td className="py-2.5 px-4 text-[14px] text-[#292823] text-right tabular-nums">
                          {delta > 0
                            ? `+${formatNok(delta)}/m²`
                            : delta < 0
                            ? `−${formatNok(Math.abs(delta))}/m²`
                            : "Lik pris"}
                        </td>
                        <td className="py-2.5 px-4 text-[14px] text-[#292823] text-right tabular-nums">
                          {peer.avgDaysToSell} dager
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/koble-til-megler?source=local-area&city=${encodeURIComponent(
                city.id
              )}&area=${encodeURIComponent(area.id)}`}
              rel="nofollow"
              className="min-h-[52px] inline-flex items-center justify-center px-6 py-3 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] font-medium transition-colors"
            >
              Få gratis lokal verdivurdering i {area.name}
            </Link>
            <Link
              href={`/boligpris/${encodeURIComponent(city.id)}`}
              className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
            >
              Se alle bydeler i {city.name}
            </Link>
            <Link
              href="/verktoy/pris-per-m2"
              className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#BFBFBD] hover:border-[#5D726A] text-[#000000] text-[15px] font-medium transition-colors"
            >
              Kilder og metode for m²-pris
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
                  {`${formatNok(area.housePriceM2)}/m²`}
                </span>{" "}
                ({diffText}). Faktisk salgspris avhenger av solforhold, standard,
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
                    {`${n.name}: ${formatNok(n.housePriceM2)}/m²`}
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
      <PriceEvidence cityId={city.id} />
      <div className="bg-[#EDF0E7] border border-[#DCE2CF] p-6 sm:p-8 space-y-5">
        <aside
          aria-label={`Kort oppsummert om boligpriser i ${city.name}`}
          className="bg-[#FFFFFF] border border-[#DCE2CF] border-l-4 border-l-[#5D726A] p-5 space-y-1.5"
        >
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#5D726A]">
            Lokale anslag · {city.name} 2026
          </p>
          <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#292823]">
            I kalkulatoren vår er det uvektede snittet av områdeanslagene i {city.name}{" "}
            <strong className="text-[#000000] tabular-nums">
              {`${formatNok(avgHouse)}/m²`}
            </strong>{" "}
            (BRA-i) i 2026. Hvert område teller likt uansett antall salg. For de {city.neighborhoods.length} områdene
            spenner prisene fra{" "}
            <strong className="text-[#000000] tabular-nums">
              {`${formatNok(lowest.housePriceM2)}/m²`}
            </strong>{" "}
            ({lowest.name}) til{" "}
            <strong className="text-[#000000] tabular-nums">
              {`${formatNok(highest.housePriceM2)}/m²`}
            </strong>{" "}
            ({highest.name}), med{" "}
            <strong className="text-[#000000] tabular-nums">
              {avgDays} dager
            </strong>{" "}
            anslått salgstid og{" "}
            <strong className="text-[#000000] tabular-nums">
              +{formatPctNo(avgYoy)} %
            </strong>{" "}
            anslått årsvekst.
          </p>
        </aside>

        <div className="space-y-2">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-[#5D726A]">
            Bydelsoversikt 2026 · {city.regionNo}
          </p>
          <h2 className="kr-h2-serif">
            Anslått kvadratmeterpris og salgstid i {city.name}
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#292823]">
            Blant områdene vi dekker i {city.name}, har vi høyest prisanslag for{" "}
            <strong className="text-[#000000]">{highest.name}</strong> (
            <span className="tabular-nums">
              {`${formatNok(highest.housePriceM2)}/m²`}
            </span>
            ), mens vi anslår kortest salgstid i{" "}
            <strong className="text-[#000000]">{fastest.name}</strong> (
            <span className="tabular-nums">{fastest.avgDaysToSell} dager</span>
            ). Velg din bydel i tabellen under for å se eksempelverdier for
            leilighet, rekkehus og enebolig.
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
            rel="nofollow"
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
              Hva er snittet for områdene i {city.name} i kalkulatoren?
            </dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
              Det uvektede snittet for{" "}
              {city.neighborhoods.length} områdeanslag i {city.name} er ca.{" "}
              <span className="tabular-nums">{`${formatNok(avgHouse)}/m²`}</span>{" "}
              (BRA-i), fra{" "}
              <span className="tabular-nums">
                {`${formatNok(lowest.housePriceM2)}/m²`}
              </span>{" "}
              i {lowest.name} til{" "}
              <span className="tabular-nums">
                {`${formatNok(highest.housePriceM2)}/m²`}
              </span>{" "}
              i {highest.name}.
            </dd>
          </div>
          <div className="pt-4">
            <dt className="text-[17px] font-semibold text-[#000000]">
              Hvor lang tid tar et boligsalg i {city.name}?
            </dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-[#292823]">
              Anslått salgstid i {city.name} ligger rundt{" "}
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
  // Compare this municipality against same-county peers first, then major national peers
  const peerMunicipalities = [
    ...NORWAY_MUNICIPALITIES_TAX.filter(
      (m) => m.id !== rule.id && m.countyNo === rule.countyNo
    ),
    ...NORWAY_MUNICIPALITIES_TAX.filter(
      (m) => m.id !== rule.id && m.countyNo !== rule.countyNo
    ),
  ].slice(0, 4);
  const matchingCity = NORWAY_CITIES.find(
    (c) => c.id === rule.cityMatchId || c.id === rule.id
  );
  const valuationLabel =
    rule.valuationMethod === "skatteetaten"
      ? "For de fleste boliger brukes Skatteetatens beregnede markedsverdi fra skattemeldingen for 2024. Sjekk skatteseddelen for å se om kommunen har satt en egen takst på din bolig."
      : rule.valuationMethod === "kommunal"
      ? "Se etter kommunens takst på skatteseddelen. Bruk taksten før reduksjon og bunnfradrag i kalkulatoren for å sammenligne med beløpet du har fått."
      : "Det er ingen eiendomsskatt på vanlig bolig i 2026. Kommunale gebyrer kan fortsatt stå på fakturaen.";
  const appealGuideText =
    rule.valuationMethod === "skatteetaten"
      ? "Hvis skatteseddelen bygger på Skatteetatens boligverdi, sjekk areal, boligtype og byggeår i skattemeldingen for 2024. Gjelder feilen en kommunal takst eller et bunnfradrag, kontakt kommunen."
      : rule.valuationMethod === "kommunal"
      ? "Sammenlign opplysningene på skatteseddelen med boligens areal og bruk. Ved feil kan du sende en begrunnet klage til kommunen. Sjekk fristen og hvilke vedlegg kommunen ber om."
      : `Velg ${rule.name} og år 2026 i SSBs tabell for å kontrollere om kommunen skriver ut eiendomsskatt på boliger og fritidsboliger.`;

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
            Eiendomsskatt på bolig · {rule.name} 2026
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
                Boligens markedsverdi påvirker derfor ikke beløpet du skal
                betale i eiendomsskatt på boligen dette året.
              </>
            )}
          </p>
          <p className="text-sm text-[#37483F]">
            Sammenlign sats og bunnfradrag for 2026 i{" "}
            <a className="underline underline-offset-4" href="https://www.ssb.no/statbank/table/14674/">SSBs kommunetabell 14674</a>.
            Kommunale gebyrer for vann, avløp og renovasjon kommer utenom.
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

        <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#F8FAF9] border border-[#DCE2CF] p-4 space-y-1.5">
              <h3 className="text-[14px] font-semibold uppercase tracking-wide text-[#5D726A]">
                Verdigrunnlag i {rule.name} (2026)
              </h3>
              <p className="text-[15px] text-[#292823] leading-relaxed">
                {valuationLabel}
              </p>
            </div>
            <div className="bg-[#F8FAF9] border border-[#DCE2CF] p-4 space-y-1.5">
              <h3 className="text-[14px] font-semibold uppercase tracking-wide text-[#5D726A]">
                {rule.hasResidentialTax ? "Slik sjekker du skatteseddelen" : "Slik sjekker du satsen"}
              </h3>
              <p className="text-[15px] text-[#292823] leading-relaxed">
                {appealGuideText}
                {rule.valuationMethod === "skatteetaten" && (
                  <>
                    {" "}
                    <a
                      className="underline underline-offset-4"
                      href="https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/bolig-og-eiendeler/bolig-eiendom-tomt/eiendomsskatt/grunnlag-eiendomsskatt/"
                    >
                      Slik endrer du grunnlaget hos Skatteetaten.
                    </a>
                  </>
                )}
              </p>
              <a
                href={rule.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block pt-1 text-[14px] font-semibold text-[#000000] underline decoration-[#5D726A] underline-offset-4 hover:text-[#5D726A]"
              >
                {rule.hasResidentialTax
                  ? `Eiendomsskatt hos ${rule.name} kommune ↗`
                  : "Se eiendomsskatt i SSBs kommunetabell ↗"}
              </a>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#DCE2CF]">
            <table className="w-full text-left border-collapse">
              <caption className="text-left px-4 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-[#5D726A] bg-[#F8FAF9] border-b border-[#DCE2CF]">
                Sammenligning: {rule.name} mot andre kommuner (bolig verdt 8 500 000 kr i 2026)
              </caption>
              <thead>
                <tr className="border-b border-[#DCE2CF] bg-[#FFFFFF]">
                  <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000]">
                    Kommune
                  </th>
                  <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000] text-right">
                    Promille
                  </th>
                  <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000] text-right">
                    Bunnfradrag
                  </th>
                  <th className="py-2.5 px-4 text-[14px] font-semibold text-[#000000] text-right">
                    Årlig skatt (8,5 mill.)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF0E7]">
                {[rule, ...peerMunicipalities].map((m) => {
                  const calc = calculatePropertyTax(m, 8_500_000, "home");
                  const isCurrent = m.id === rule.id;
                  return (
                    <tr
                      key={m.id}
                      className={isCurrent ? "bg-[#EDF0E7]/70 font-medium" : "hover:bg-[#EDF0E7]/35"}
                    >
                      <td className="py-2.5 px-4 text-[15px]">
                        {isCurrent ? (
                          <strong className="text-[#000000]">{m.name} (valgt)</strong>
                        ) : (
                          <Link
                            href={`/verktoy/eiendomsskatt/${encodeURIComponent(m.id)}`}
                            className="text-[#000000] underline decoration-[#5D726A] underline-offset-4 hover:text-[#5D726A]"
                          >
                            Eiendomsskatt {m.name}
                          </Link>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-[14px] text-[#292823] text-right tabular-nums">
                        {m.hasResidentialTax
                          ? `${m.promilleHome.toFixed(2).replace(".", ",")} ‰`
                          : "0 ‰"}
                      </td>
                      <td className="py-2.5 px-4 text-[14px] text-[#292823] text-right tabular-nums">
                        {m.hasResidentialTax
                          ? m.bunnfradragHome > 0
                            ? formatNok(m.bunnfradragHome)
                            : "0 kr"
                          : "Fritatt"}
                      </td>
                      <td className="py-2.5 px-4 text-[15px] font-semibold text-[#000000] text-right tabular-nums">
                        {formatNok(calc.annualTax)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href={`/koble-til-megler?source=property-tax&municipality=${encodeURIComponent(
              rule.id
            )}${matchingCity ? `&city=${encodeURIComponent(matchingCity.id)}` : ""}`}
            rel="nofollow"
            className="min-h-[52px] inline-flex items-center justify-center px-6 py-3 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[16px] font-medium transition-colors"
          >
            Få fersk verdivurdering i {rule.name}
          </Link>
          <Link
            href="/verktoy/eiendomsskatt"
            className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
          >
            Sammenlign alle 20 kommuner
          </Link>
          <Link
            href="/verktoy/gevinstskatt"
            className="min-h-[52px] inline-flex items-center justify-center px-5 py-3 bg-[#FFFFFF] border border-[#BFBFBD] hover:border-[#5D726A] text-[#000000] text-[15px] font-medium transition-colors"
          >
            Beregn gevinstskatt ved salg
          </Link>
        </div>

        <div className="pt-4 border-t border-[#DCE2CF] space-y-2">
          <h3 className="text-[14px] font-semibold uppercase tracking-wide text-[#5D726A]">
            Sjekk eiendomsskatt i andre norske kommuner (2026)
          </h3>
          <div className="flex flex-wrap gap-2">
            {siblings.map((m) => (
              <Link
                key={m.id}
                href={`/verktoy/eiendomsskatt/${encodeURIComponent(m.id)}`}
                className="px-3 py-1.5 text-[14px] bg-[#FFFFFF] hover:bg-[#DCE2CF]/60 text-[#000000] border border-[#DCE2CF] transition-colors"
              >
                Eiendomsskatt {m.name}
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
