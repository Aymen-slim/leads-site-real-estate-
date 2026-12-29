import Link from "next/link";
import { formatNok } from "@/data/norwayData";
import { changeLabel, marketFor, priceCsv, priceMarkets, priceSource } from "@/lib/ssbPrices";

const amount = (value: number) => formatNok(value).replaceAll(" ", "\u00a0");
const number = new Intl.NumberFormat("nb-NO");
const linkStyle = "text-[#16593F] underline underline-offset-4 font-semibold";
const sectionStyle = "bg-white border border-[#DCE2CF] p-4 sm:p-8 space-y-4 text-[#23362D]";

export function CityPriceLead({ cityId }: { cityId: string }) {
  const market = marketFor(cityId);
  if (!market) return null;
  const all = market.rows[0];
  return (
    <p className="mt-2 leading-relaxed text-[#33483C]">
      I {market.name} kommune var snittprisen <strong>{amount(all.price)} per m²</strong> i
      3. kvartal 2026. SSB registrerte {number.format(all.sales)} salg.
      {" "}<a className={linkStyle} href="#boligtyper">Se tall per boligtype</a>.
      Velg et område nedenfor for et lokalt anslag.
    </p>
  );
}

export function PriceEvidence({ cityId }: { cityId?: string }) {
  const market = cityId ? marketFor(cityId) : undefined;
  const comparison = market
    ? market.rows.map(row => ({ ...row, name: row.type, href: "" }))
    : priceMarkets.map(city => ({ ...city.rows[1], name: city.name, href: "/boligpris/" + city.id }));
  if (!market) comparison.sort((a, b) => b.price - a.price);
  const apartment = market?.rows[1];
  return (
    <section id={market ? "boligtyper" : "sammenlign"} aria-label="Kvadratmeterpriser fra SSB"
      className={sectionStyle + " scroll-mt-28 max-w-5xl mx-auto mt-6"}>
      <p className="text-sm tracking-wide font-semibold text-[#476554]">SSB · 3. kvartal 2026</p>
      <h2 className="kr-h2-serif">
        {market ? "Kvadratmeterpris i " + market.name + " etter boligtype"
          : "Hvor mange kvadratmeter får du for 5 millioner?"}
      </h2>
      <p className="max-w-3xl leading-relaxed">
        {market && apartment
          ? <>I {market.name} kostet en blokkleilighet i snitt {amount(apartment.price)} per m².
              For 70 m² tilsvarer det <strong>{amount(apartment.price * 70)}</strong>.
              Samme regnestykke med snittprisen fra 3. kvartal 2025 gir {amount(apartment.previous * 70)}.</>
          : <>Sammenlign blokkleiligheter i {comparison.length} kommuner. Vi deler fem millioner kroner på
              gjennomsnittlig kvadratmeterpris i hver kommune. Det gir omtrent {Math.round(5_000_000 / comparison[0].price)} m²
              i {comparison[0].name} og {Math.round(5_000_000 / comparison[comparison.length-1].price)} m²
              i {comparison[comparison.length-1].name}. Omkostninger er holdt utenfor.</>}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-left tabular-nums text-xs sm:text-base">
          <caption className="sr-only">Gjennomsnittspris per m² BRA-i og forskjell fra 3. kvartal 2025</caption>
          <thead className="bg-[#EDF0E7]">
            <tr>
              <th scope="col" className="p-2 sm:p-3">{market ? "Boligtype" : "Kommune"}</th>
              <th scope="col" className="py-3 px-1 text-right">Kr/m²</th>
              <th scope="col" className="py-3 px-1 text-right">{market ? "Salg" : "Areal"}</th>
              <th scope="col" className="py-3 px-1 sm:px-3 text-right">Endring</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(row => (
              <tr key={row.name} className="border-b border-[#DCE2CF]">
                <th scope="row" className="py-3 px-1 sm:px-3 font-medium">
                  {row.href ? <Link className={linkStyle} href={row.href}>{row.name}</Link> : row.name}
                </th>
                <td className="px-1 text-right whitespace-nowrap">{number.format(row.price)}</td>
                <td className="px-1 text-right whitespace-nowrap">
                  {market ? number.format(row.sales) : Math.round(5_000_000 / row.price) + " m²"}
                </td>
                <td className="px-1 sm:px-3 text-right whitespace-nowrap">{changeLabel(row.change)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm leading-relaxed max-w-3xl">
        Tallene kommer fra <a className={linkStyle} href={priceSource}>Statistisk sentralbyrå, tabell 14310</a>
        {" "}(<a className={linkStyle} href="https://www.ssb.no/diverse/lisens">CC BY 4.0</a>).
        VurderBoligen har beregnet eksemplene og endringen i gjennomsnittspris per m² BRA-i
        fra 3. kvartal 2025 til 3. kvartal 2026. Hvilke boliger som ble solgt påvirker snittet.
        Endringen sier derfor lite om verdiutviklingen til én bestemt bolig.
      </p>
      <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <a href={priceCsv} download className={linkStyle}>Last ned tall for alle {priceMarkets.length} kommuner (CSV)</a>
        {market
          ? <Link href="/verktoy/pris-per-m2#sammenlign" className={linkStyle}>Sammenlign hva 5 millioner gir i andre kommuner</Link>
          : <Link href="/guider/verdivurdering-og-e-takst" className={linkStyle}>Når trenger du en verdivurdering?</Link>}
      </div>
    </section>
  );
}
