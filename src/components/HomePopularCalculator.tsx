"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { NORWAY_CITIES, formatNok } from "@/data/norwayData";
import {
  NORWAY_MUNICIPALITIES_TAX,
  calculatePropertyTax,
} from "@/data/norwayToolsData";
import { ArrowRightIcon } from "@/components/Icons";

type CalcTab = "net" | "m2" | "bridge" | "tax";

interface HomePopularCalculatorProps {
  variant?: "classic" | "modern";
}

const TABS: {
  id: CalcTab;
  labelNo: string;
  labelEn: string;
}[] = [
  { id: "net", labelNo: "Meglerkostnad & Netto", labelEn: "Broker Fee & Net" },
  { id: "m2", labelNo: "Pris per m²", labelEn: "Price per m²" },
  { id: "bridge", labelNo: "Mellomfinansiering", labelEn: "Bridge Loan" },
  { id: "tax", labelNo: "Eiendomsskatt 2026", labelEn: "Property Tax 2026" },
];

export function HomePopularCalculator({
  variant = "classic",
}: HomePopularCalculatorProps) {
  const { lang, trackClick } = useApp();
  const isModern = variant === "modern";

  const [tab, setTab] = useState<CalcTab>("net");

  // Tab 1: Broker fee & net cash
  const [salePrice, setSalePrice] = useState<number>(5_500_000);
  const [mortgage, setMortgage] = useState<number>(2_200_000);
  const [commissionRate, setCommissionRate] = useState<number>(1.5);

  // Tab 2: Price per m2
  const [cityId, setCityId] = useState<string>(NORWAY_CITIES[0].id);
  const [areaId, setAreaId] = useState<string>(NORWAY_CITIES[0].neighborhoods[0].id);
  const [sqm, setSqm] = useState<number>(100);

  // Tab 3: Bridge loan
  const [bridgeHomeValue, setBridgeHomeValue] = useState<number>(6_000_000);
  const [bridgeLoan, setBridgeLoan] = useState<number>(2_500_000);
  const [overlapMonths, setOverlapMonths] = useState<number>(2);

  // Tab 4: Property tax
  const [muniId, setMuniId] = useState<string>(NORWAY_MUNICIPALITIES_TAX[0].id);
  const [taxHomeValue, setTaxHomeValue] = useState<number>(8_500_000);

  // Calculations — Tab 1
  const commissionFee = Math.max(
    45_000,
    Math.round((salePrice * commissionRate) / 100)
  );
  const packageAndReport = 42_000;
  const totalSellingCosts = commissionFee + packageAndReport;
  const netProceeds = Math.max(0, salePrice - totalSellingCosts - mortgage);

  // Calculations — Tab 2
  const currentCity =
    NORWAY_CITIES.find((c) => c.id === cityId) || NORWAY_CITIES[0];
  const currentArea =
    currentCity.neighborhoods.find((n) => n.id === areaId) ||
    currentCity.neighborhoods[0];
  const estimatedAreaValue = currentArea.housePriceM2 * sqm;

  const handleCityChange = (nextCityId: string) => {
    setCityId(nextCityId);
    const found = NORWAY_CITIES.find((c) => c.id === nextCityId);
    if (found && found.neighborhoods.length > 0) {
      setAreaId(found.neighborhoods[0].id);
    }
  };

  // Calculations — Tab 3
  const lockedEquity = Math.max(0, bridgeHomeValue - bridgeLoan);
  const monthlyGrossInterest = Math.round(
    (lockedEquity * 0.069) / 12 + (bridgeLoan * 0.053) / 12
  );
  const monthlyNetInterest = Math.round(monthlyGrossInterest * 0.78);
  const totalOverlapCost = monthlyNetInterest * overlapMonths;
  const bankStressMax = Math.round(bridgeHomeValue * 0.85);

  // Calculations — Tab 4
  const taxRule =
    NORWAY_MUNICIPALITIES_TAX.find((m) => m.id === muniId) ||
    NORWAY_MUNICIPALITIES_TAX[0];
  const taxCalc = calculatePropertyTax(taxRule, taxHomeValue, "home");

  // Shared CTA & Deep-link targets per active tab
  const ctaConfig: Record<
    CalcTab,
    {
      source: string;
      href: string;
      ctaNo: string;
      ctaEn: string;
      toolHref: string;
      toolLabelNo: string;
      toolLabelEn: string;
    }
  > = {
    net: {
      source: "home-calc-net",
      href: `/koble-til-megler?source=home-calc-net&price=${salePrice}&net=${netProceeds}`,
      ctaNo: "Få gratis verdivurdering & sammenlign meglere",
      ctaEn: "Get free valuation & compare agents",
      toolHref: "/verktoy/meglerkostnad",
      toolLabelNo: "Åpne full meglerkalkulator",
      toolLabelEn: "Open full broker fee calculator",
    },
    m2: {
      source: "home-calc-m2",
      href: `/koble-til-megler?source=home-calc-m2&city=${encodeURIComponent(
        currentCity.id
      )}&area=${encodeURIComponent(currentArea.id)}&price=${estimatedAreaValue}`,
      ctaNo: `Få presis verdivurdering i ${currentArea.name}`,
      ctaEn: `Get exact valuation in ${currentArea.name}`,
      toolHref: `/boligpris/${encodeURIComponent(
        currentCity.id
      )}/${encodeURIComponent(currentArea.id)}`,
      toolLabelNo: `Se alle tall for ${currentArea.name}`,
      toolLabelEn: `View all stats for ${currentArea.name}`,
    },
    bridge: {
      source: "home-calc-bridge",
      href: `/koble-til-megler?source=home-calc-bridge&price=${bridgeHomeValue}`,
      ctaNo: "Bestill E-takst før du søker mellomfinansiering",
      ctaEn: "Request E-takst before bridge financing",
      toolHref: "/verktoy/mellomfinansiering",
      toolLabelNo: "Åpne full mellomfinansieringskalkulator",
      toolLabelEn: "Open full bridge loan calculator",
    },
    tax: {
      source: "home-calc-tax",
      href: `/koble-til-megler?source=home-calc-tax&municipality=${encodeURIComponent(
        taxRule.id
      )}&price=${taxHomeValue}`,
      ctaNo: `Få verdivurdering i ${taxRule.name}`,
      ctaEn: `Request valuation in ${taxRule.name}`,
      toolHref: `/verktoy/eiendomsskatt/${encodeURIComponent(taxRule.id)}`,
      toolLabelNo: `Se eiendomsskatt-regler i ${taxRule.name}`,
      toolLabelEn: `View ${taxRule.name} tax rules`,
    },
  };

  const activeCta = ctaConfig[tab];

  // Theme tokens
  const sectionBg = isModern
    ? "bg-[#F4F5F0] text-[#1D281C] py-8 sm:py-12"
    : "bg-[#FFFFFF] text-[#292823] py-10 sm:py-14 border-b border-[#DCE2CF]";
  const containerClass = isModern ? "nm-container" : "kr-container";
  const cardSurface = isModern
    ? "bg-[#FFFFFF] border border-[#DCE2D4] rounded-2xl p-5 sm:p-8 shadow-xs"
    : "bg-[#EDF0E7]/55 border border-[#DCE2CF] rounded-none p-5 sm:p-8";
  const resultSurface = isModern
    ? "bg-[#F8FAF9] border border-[#B8C2AE] rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5"
    : "bg-[#FFFFFF] border-2 border-[#5D726A] rounded-none p-5 sm:p-7 flex flex-col justify-between gap-5";
  const sliderClass = isModern ? "nm-slider" : "kr-slider";
  const selectClass = isModern
    ? "w-full min-h-[48px] px-3.5 py-2.5 text-[15px] font-semibold bg-[#F4F5F0] border border-[#B8C2AE] focus:border-[#243323] focus:outline-none rounded-xl text-[#1D281C] cursor-pointer"
    : "w-full min-h-[48px] px-3.5 py-2.5 text-[15px] font-semibold bg-[#FFFFFF] border border-[#5D726A] focus:outline-none rounded-none text-[#000000] cursor-pointer";
  const primaryBtn = isModern
    ? "nm-btn-primary w-full justify-between"
    : "min-h-[50px] w-full inline-flex items-center justify-between gap-3 px-5 py-3 rounded-none bg-[#B8C49E] hover:bg-[#C5D0AF] border border-[#5D726A] text-[#000000] text-[15px] sm:text-[16px] font-medium transition-colors";
  const dividerColor = isModern ? "divide-[#DCE2D4]" : "divide-[#DCE2CF]";
  const headingText = isModern ? "text-[#1D281C]" : "text-[#000000]";
  const mutedText = isModern ? "text-[#495647]" : "text-[#5A5954]";

  return (
    <section id="popular-calculator" className={sectionBg}>
      <div className={containerClass}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div className="space-y-1.5">
            <p
              className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${
                isModern ? "text-[#147A53]" : "text-[#5D726A]"
              }`}
            >
              {lang === "no"
                ? "MEST BRUKTE KALKULATORER (2026)"
                : "MOST SEARCHED CALCULATORS (2026)"}
            </p>
            <h2 className={isModern ? "nm-h2 text-[#1D281C]" : "kr-h2-serif"}>
              {lang === "no"
                ? "Regn ut tallene som betyr mest før du selger"
                : "Calculate the numbers that matter before selling"}
            </h2>
          </div>

          <Link
            href="/verktoy"
            className={`inline-flex items-center gap-1.5 text-[14px] font-semibold underline underline-offset-4 shrink-0 ${
              isModern
                ? "text-[#147A53] hover:text-[#0F3D2E]"
                : "text-[#000000] decoration-[#5D726A] hover:text-[#5D726A]"
            }`}
          >
            <span>
              {lang === "no" ? "Se alle 15 kalkulatorer" : "View all 15 calculators"}
            </span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean 4-Tab Bar */}
        <div
          role="tablist"
          aria-label={
            lang === "no" ? "Velg boligkalkulator" : "Choose property calculator"
          }
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-5"
        >
          {TABS.map((tItem) => {
            const active = tab === tItem.id;
            return (
              <button
                key={tItem.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(tItem.id)}
                className={`min-h-[46px] px-3.5 py-2.5 text-[14px] sm:text-[15px] font-semibold border transition-colors cursor-pointer text-center ${
                  isModern ? "rounded-xl" : "rounded-none"
                } ${
                  active
                    ? isModern
                      ? "bg-[#243323] border-[#243323] text-[#FFFFFF]"
                      : "bg-[#5D726A] border-[#5D726A] text-[#FFFFFF]"
                    : isModern
                    ? "bg-[#FFFFFF] border-[#DCE2D4] hover:border-[#243323] text-[#1D281C]"
                    : "bg-[#EDF0E7]/60 border-[#DCE2CF] hover:border-[#5D726A] text-[#292823]"
                }`}
              >
                {lang === "no" ? tItem.labelNo : tItem.labelEn}
              </button>
            );
          })}
        </div>

        {/* Calculator Body: Clean 12-Col Split */}
        <div className={cardSurface}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* LEFT: 2–3 Simple Controls */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              {tab === "net" && (
                <>
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <label
                        htmlFor="hc-sale-price"
                        className={`text-[15px] sm:text-[16px] font-semibold ${headingText}`}
                      >
                        {lang === "no"
                          ? "Forventet salgspris"
                          : "Expected sale price"}
                      </label>
                      <output
                        htmlFor="hc-sale-price"
                        className={`text-[20px] sm:text-[22px] font-semibold tabular-nums ${headingText}`}
                      >
                        {formatNok(salePrice)}
                      </output>
                    </div>
                    <input
                      id="hc-sale-price"
                      type="range"
                      min={2_000_000}
                      max={15_000_000}
                      step={250_000}
                      value={salePrice}
                      onChange={(e) => setSalePrice(Number(e.target.value))}
                      style={
                        {
                          "--attr-min": 2_000_000,
                          "--attr-max": 15_000_000,
                          "--control-value": salePrice,
                        } as React.CSSProperties
                      }
                      className={sliderClass}
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <label
                        htmlFor="hc-mortgage"
                        className={`text-[15px] sm:text-[16px] font-semibold ${headingText}`}
                      >
                        {lang === "no"
                          ? "Restlån som skal innfris"
                          : "Remaining mortgage"}
                      </label>
                      <output
                        htmlFor="hc-mortgage"
                        className={`text-[20px] sm:text-[22px] font-semibold tabular-nums ${headingText}`}
                      >
                        {formatNok(mortgage)}
                      </output>
                    </div>
                    <input
                      id="hc-mortgage"
                      type="range"
                      min={0}
                      max={10_000_000}
                      step={100_000}
                      value={mortgage}
                      onChange={(e) => setMortgage(Number(e.target.value))}
                      style={
                        {
                          "--attr-min": 0,
                          "--attr-max": 10_000_000,
                          "--control-value": mortgage,
                        } as React.CSSProperties
                      }
                      className={sliderClass}
                    />
                  </div>

                  <div>
                    <span className={`block text-[14px] font-semibold mb-2 ${headingText}`}>
                      {lang === "no" ? "Meglerprovisjon" : "Broker commission"}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[1.0, 1.5, 2.0].map((rate) => {
                        const active = commissionRate === rate;
                        return (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => setCommissionRate(rate)}
                            aria-pressed={active}
                            className={`min-h-[44px] px-3 py-2 text-[14px] font-semibold border transition-colors cursor-pointer tabular-nums ${
                              isModern ? "rounded-xl" : "rounded-none"
                            } ${
                              active
                                ? isModern
                                  ? "bg-[#E7ECE0] border-[#243323] text-[#1D281C]"
                                  : "bg-[#DCE2CF] border-[#5D726A] text-[#000000]"
                                : isModern
                                ? "bg-[#F4F5F0] border-[#DCE2D4] text-[#495647]"
                                : "bg-[#FFFFFF] border-[#BFBFBD] text-[#292823]"
                            }`}
                          >
                            {rate.toFixed(1).replace(".", lang === "no" ? "," : ".")} %
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {tab === "m2" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="hc-city"
                        className={`block text-[14px] font-semibold mb-1.5 ${headingText}`}
                      >
                        {lang === "no" ? "By / kommune" : "City / municipality"}
                      </label>
                      <select
                        id="hc-city"
                        value={cityId}
                        onChange={(e) => handleCityChange(e.target.value)}
                        className={selectClass}
                      >
                        {NORWAY_CITIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hc-area"
                        className={`block text-[14px] font-semibold mb-1.5 ${headingText}`}
                      >
                        {lang === "no" ? "Bydel / område" : "Neighborhood"}
                      </label>
                      <select
                        id="hc-area"
                        value={areaId}
                        onChange={(e) => setAreaId(e.target.value)}
                        className={selectClass}
                      >
                        {currentCity.neighborhoods.map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <label
                        htmlFor="hc-sqm"
                        className={`text-[15px] sm:text-[16px] font-semibold ${headingText}`}
                      >
                        {lang === "no" ? "Boligens areal (BRA-i)" : "Floor area (BRA-i)"}
                      </label>
                      <output
                        htmlFor="hc-sqm"
                        className={`text-[20px] sm:text-[22px] font-semibold tabular-nums ${headingText}`}
                      >
                        {sqm} m²
                      </output>
                    </div>
                    <input
                      id="hc-sqm"
                      type="range"
                      min={25}
                      max={260}
                      step={5}
                      value={sqm}
                      onChange={(e) => setSqm(Number(e.target.value))}
                      style={
                        {
                          "--attr-min": 25,
                          "--attr-max": 260,
                          "--control-value": sqm,
                        } as React.CSSProperties
                      }
                      className={sliderClass}
                    />
                  </div>
                </>
              )}

              {tab === "bridge" && (
                <>
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <label
                        htmlFor="hc-bridge-val"
                        className={`text-[15px] sm:text-[16px] font-semibold ${headingText}`}
                      >
                        {lang === "no"
                          ? "Verdi på bolig som skal selges"
                          : "Value of home to sell"}
                      </label>
                      <output
                        htmlFor="hc-bridge-val"
                        className={`text-[20px] sm:text-[22px] font-semibold tabular-nums ${headingText}`}
                      >
                        {formatNok(bridgeHomeValue)}
                      </output>
                    </div>
                    <input
                      id="hc-bridge-val"
                      type="range"
                      min={2_000_000}
                      max={15_000_000}
                      step={250_000}
                      value={bridgeHomeValue}
                      onChange={(e) => setBridgeHomeValue(Number(e.target.value))}
                      style={
                        {
                          "--attr-min": 2_000_000,
                          "--attr-max": 15_000_000,
                          "--control-value": bridgeHomeValue,
                        } as React.CSSProperties
                      }
                      className={sliderClass}
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <label
                        htmlFor="hc-bridge-loan"
                        className={`text-[15px] sm:text-[16px] font-semibold ${headingText}`}
                      >
                        {lang === "no" ? "Eksisterende lån" : "Existing mortgage"}
                      </label>
                      <output
                        htmlFor="hc-bridge-loan"
                        className={`text-[20px] sm:text-[22px] font-semibold tabular-nums ${headingText}`}
                      >
                        {formatNok(bridgeLoan)}
                      </output>
                    </div>
                    <input
                      id="hc-bridge-loan"
                      type="range"
                      min={0}
                      max={10_000_000}
                      step={100_000}
                      value={bridgeLoan}
                      onChange={(e) => setBridgeLoan(Number(e.target.value))}
                      style={
                        {
                          "--attr-min": 0,
                          "--attr-max": 10_000_000,
                          "--control-value": bridgeLoan,
                        } as React.CSSProperties
                      }
                      className={sliderClass}
                    />
                  </div>

                  <div>
                    <span className={`block text-[14px] font-semibold mb-2 ${headingText}`}>
                      {lang === "no"
                        ? "Forventet overlapp med to boliger"
                        : "Expected overlap period"}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((m) => {
                        const active = overlapMonths === m;
                        return (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setOverlapMonths(m)}
                            aria-pressed={active}
                            className={`min-h-[44px] px-3 py-2 text-[14px] font-semibold border transition-colors cursor-pointer ${
                              isModern ? "rounded-xl" : "rounded-none"
                            } ${
                              active
                                ? isModern
                                  ? "bg-[#E7ECE0] border-[#243323] text-[#1D281C]"
                                  : "bg-[#DCE2CF] border-[#5D726A] text-[#000000]"
                                : isModern
                                ? "bg-[#F4F5F0] border-[#DCE2D4] text-[#495647]"
                                : "bg-[#FFFFFF] border-[#BFBFBD] text-[#292823]"
                            }`}
                          >
                            {lang === "no" ? `${m} mnd.` : `${m} mo`}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {tab === "tax" && (
                <>
                  <div>
                    <label
                      htmlFor="hc-muni"
                      className={`block text-[14px] font-semibold mb-1.5 ${headingText}`}
                    >
                      {lang === "no"
                        ? "Velg norsk kommune (2026-vedtak)"
                        : "Select municipality (2026 rates)"}
                    </label>
                    <select
                      id="hc-muni"
                      value={muniId}
                      onChange={(e) => setMuniId(e.target.value)}
                      className={selectClass}
                    >
                      {NORWAY_MUNICIPALITIES_TAX.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.countyNo})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <label
                        htmlFor="hc-tax-val"
                        className={`text-[15px] sm:text-[16px] font-semibold ${headingText}`}
                      >
                        {lang === "no" ? "Boligens markedsverdi" : "Home market value"}
                      </label>
                      <output
                        htmlFor="hc-tax-val"
                        className={`text-[20px] sm:text-[22px] font-semibold tabular-nums ${headingText}`}
                      >
                        {formatNok(taxHomeValue)}
                      </output>
                    </div>
                    <input
                      id="hc-tax-val"
                      type="range"
                      min={2_000_000}
                      max={20_000_000}
                      step={250_000}
                      value={taxHomeValue}
                      onChange={(e) => setTaxHomeValue(Number(e.target.value))}
                      style={
                        {
                          "--attr-min": 2_000_000,
                          "--attr-max": 20_000_000,
                          "--control-value": taxHomeValue,
                        } as React.CSSProperties
                      }
                      className={sliderClass}
                    />
                  </div>
                </>
              )}
            </div>

            {/* RIGHT: Clean Result Ledger + Action */}
            <div className={`lg:col-span-6 ${resultSurface}`}>
              <div className="space-y-4">
                <div className={`divide-y ${dividerColor} text-[15px]`}>
                  {tab === "net" && (
                    <>
                      <div className="flex justify-between items-baseline gap-4 pb-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? `Meglerprovisjon (${commissionRate
                                .toFixed(1)
                                .replace(".", ",")} %)`
                            : `Broker commission (${commissionRate.toFixed(1)}%)`}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          − {formatNok(commissionFee)}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 py-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? "Pakke, oppgjør & tilstandsrapport (ca.)"
                            : "Marketing, settlement & inspection (est.)"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          − {formatNok(packageAndReport)}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 pt-2.5">
                        <span className={mutedText}>
                          {lang === "no" ? "Innfrielse av restlån" : "Mortgage payoff"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          − {formatNok(mortgage)}
                        </span>
                      </div>
                    </>
                  )}

                  {tab === "m2" && (
                    <>
                      <div className="flex justify-between items-baseline gap-4 pb-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? `Snittpris i ${currentArea.name}`
                            : `Avg. price in ${currentArea.name}`}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {formatNok(currentArea.housePriceM2)} / m²
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 py-2.5">
                        <span className={mutedText}>
                          {lang === "no" ? "Gjennomsnittlig salgstid" : "Avg. days to sell"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {currentArea.avgDaysToSell}{" "}
                          {lang === "no" ? "dager" : "days"}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 pt-2.5">
                        <span className={mutedText}>
                          {lang === "no" ? "Prisvekst siste 12 mnd." : "12-month price growth"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          +{currentArea.yoyGrowthPct.toFixed(1).replace(".", ",")} %
                        </span>
                      </div>
                    </>
                  )}

                  {tab === "bridge" && (
                    <>
                      <div className="flex justify-between items-baseline gap-4 pb-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? "Bundet egenkapital (mellomfinansiering)"
                            : "Bridge loan amount (locked equity)"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {formatNok(lockedEquity)}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 py-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? "Bankens 15 % sikkerhetsmargin"
                            : "Bank 15% safety valuation"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {formatNok(bankStressMax)}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 pt-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? "Rentekostnad per mnd. (etter 22 % fradrag)"
                            : "Monthly interest (after 22% tax relief)"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {formatNok(monthlyNetInterest)} /{" "}
                          {lang === "no" ? "mnd" : "mo"}
                        </span>
                      </div>
                    </>
                  )}

                  {tab === "tax" && (
                    <>
                      <div className="flex justify-between items-baseline gap-4 pb-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? `Vedtatt 2026-sats i ${taxRule.name}`
                            : `2026 rate in ${taxRule.name}`}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {taxRule.hasResidentialTax
                            ? `${taxRule.promilleHome
                                .toFixed(2)
                                .replace(".", lang === "no" ? "," : ".")} ‰`
                            : lang === "no"
                            ? "0 kr (fritatt)"
                            : "0 kr (exempt)"}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 py-2.5">
                        <span className={mutedText}>
                          {lang === "no"
                            ? "Bunnfradrag (etter 30 % reduksjon)"
                            : "Threshold (after 30% reduction)"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {taxRule.hasResidentialTax
                            ? formatNok(taxRule.bunnfradragHome)
                            : "0 kr"}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-4 pt-2.5">
                        <span className={mutedText}>
                          {lang === "no" ? "Per måned" : "Per month"}
                        </span>
                        <span className={`font-semibold tabular-nums ${headingText}`}>
                          {formatNok(taxCalc.monthlyTax)} /{" "}
                          {lang === "no" ? "mnd" : "mo"}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Big Highlight Box */}
                <div
                  className={`p-4 border ${
                    isModern
                      ? "bg-[#E7ECE0] border-[#B8C2AE] rounded-xl"
                      : "bg-[#EDF0E7] border-[#DCE2CF] rounded-none"
                  }`}
                >
                  <span className={`block text-[13px] font-medium ${mutedText}`}>
                    {tab === "net"
                      ? lang === "no"
                        ? "Estimert netto utbetalt på konto (skattefritt ved botid)"
                        : "Estimated net payout (tax-free with 12/24 mo residency)"
                      : tab === "m2"
                      ? lang === "no"
                        ? `Veiledende verdi for ${sqm} m² i ${currentArea.name}`
                        : `Indicative value for ${sqm} m² in ${currentArea.name}`
                      : tab === "bridge"
                      ? lang === "no"
                        ? `Total rentekostnad for ${overlapMonths} mnd. overlapp (etter skatt)`
                        : `Total interest cost over ${overlapMonths} mo overlap (after tax)`
                      : lang === "no"
                      ? `Estimert årlig eiendomsskatt i ${taxRule.name} (2026)`
                      : `Estimated annual property tax in ${taxRule.name} (2026)`}
                  </span>
                  <span
                    className={`mt-1 block text-[28px] sm:text-[34px] font-semibold tabular-nums leading-tight ${headingText}`}
                  >
                    {tab === "net"
                      ? formatNok(netProceeds)
                      : tab === "m2"
                      ? formatNok(estimatedAreaValue)
                      : tab === "bridge"
                      ? formatNok(totalOverlapCost)
                      : `${formatNok(taxCalc.annualTax)} / ${
                          lang === "no" ? "år" : "yr"
                        }`}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <Link
                  href={activeCta.href}
                  rel="nofollow"
                  onClick={() => trackClick(activeCta.source)}
                  className={primaryBtn}
                >
                  <span>
                    {lang === "no" ? activeCta.ctaNo : activeCta.ctaEn}
                  </span>
                  <ArrowRightIcon className="w-5 h-5 shrink-0" />
                </Link>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <Link
                    href={activeCta.toolHref}
                    className={`font-medium underline underline-offset-4 ${
                      isModern
                        ? "text-[#147A53] hover:text-[#0F3D2E]"
                        : "text-[#000000] decoration-[#5D726A] hover:text-[#5D726A]"
                    }`}
                  >
                    {lang === "no" ? activeCta.toolLabelNo : activeCta.toolLabelEn} →
                  </Link>
                  <span className={mutedText}>
                    {lang === "no"
                      ? "Veiledende 2026-tall"
                      : "Indicative 2026 figures"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
