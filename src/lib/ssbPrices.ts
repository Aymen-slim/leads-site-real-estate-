import prices from "@/data/ssbPrices.json";

// Statistics Norway, table 14310, municipality level. Source data CC BY 4.0.
// Tuple order: kr/m² in 2026Q3, transactions in 2026Q3, kr/m² in 2025Q3.
export const priceSource = "https://www.ssb.no/statbank/table/14310/";
export const priceCsv = "/boligpriser-2026-k3.csv";
export const housingTypes = ["Alle boligtyper", "Blokkleiligheter", "Småhus", "Eneboliger"];
export const priceMarkets = Object.entries(prices).map(([id, market]) => ({
  id,
  ...market,
  rows: market.rows.map(([price, sales, previous], i) => ({
    type: housingTypes[i],
    price,
    sales,
    previous,
    change: (price - previous) / previous * 100,
  })),
})).sort((a, b) => b.rows[0].price - a.rows[0].price);

export function marketFor(id: string) {
  return priceMarkets.find((market) => market.id === id);
}

export function changeLabel(pct: number) {
  const value = Math.round(pct * 10) / 10;
  return (value > 0 ? "+" : "") + value.toFixed(1).replace(".", ",") + " %";
}
