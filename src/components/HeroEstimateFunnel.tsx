"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { NORWAY_CITIES, formatNok } from "@/data/norwayData";
import { getConsent } from "@/lib/consent";
import { sendGaEvent, setGoogleAdsEnhancedUserData } from "@/lib/ga";
import {
  buildTakkUrl,
  captureAttribution,
  getOrCreateSessionId,
  getOrCreateVisitorId,
  isTrackingDisabled,
  sendTrackEvent,
} from "@/lib/trackerClient";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckMarkIcon,
  ScaleMeasureIcon,
} from "@/components/Icons";

export type HeroFunnelSource = "hero-funnel-a" | "hero-funnel-b" | "hero-funnel-m";

interface HeroEstimateFunnelProps {
  source: HeroFunnelSource;
  variant?: "classic" | "modern";
}

type PropertyOptionId = "house" | "apartment" | "townhouse" | "cabin";
type TimelineOptionId = "1-3-months" | "3-6-months" | "exploring";

interface PropertyOption {
  id: PropertyOptionId;
  apiType: "house" | "apartment" | "cabin";
  titleNo: string;
  titleEn: string;
  subNo: string;
  subEn: string;
  defaultSqm: number;
  minSqm: number;
  maxSqm: number;
  stepSqm: number;
}

const PROPERTY_OPTIONS: PropertyOption[] = [
  {
    id: "house",
    apiType: "house",
    titleNo: "Enebolig",
    titleEn: "Detached Home",
    subNo: "Villa / helårsbolig",
    subEn: "Villa / full-year home",
    defaultSqm: 160,
    minSqm: 80,
    maxSqm: 340,
    stepSqm: 5,
  },
  {
    id: "apartment",
    apiType: "apartment",
    titleNo: "Leilighet",
    titleEn: "Apartment",
    subNo: "Borettslag / selveier",
    subEn: "Co-op / freehold flat",
    defaultSqm: 75,
    minSqm: 25,
    maxSqm: 180,
    stepSqm: 5,
  },
  {
    id: "townhouse",
    apiType: "house",
    titleNo: "Rekkehus",
    titleEn: "Townhouse",
    subNo: "Tomannsbolig / kjede",
    subEn: "Semi-detached / row",
    defaultSqm: 120,
    minSqm: 70,
    maxSqm: 220,
    stepSqm: 5,
  },
  {
    id: "cabin",
    apiType: "cabin",
    titleNo: "Hytte",
    titleEn: "Cabin",
    subNo: "Fritidsbolig fjell / sjø",
    subEn: "Mountain / coastal cabin",
    defaultSqm: 90,
    minSqm: 35,
    maxSqm: 240,
    stepSqm: 5,
  },
];

const TIMELINE_OPTIONS: {
  id: TimelineOptionId;
  labelNo: string;
  labelEn: string;
}[] = [
  { id: "1-3-months", labelNo: "1–3 mnd.", labelEn: "1–3 mo" },
  { id: "3-6-months", labelNo: "3–6 mnd.", labelEn: "3–6 mo" },
  { id: "exploring", labelNo: "Vurderer", labelEn: "Exploring" },
];

export function HeroEstimateFunnel({
  source,
  variant = "classic",
}: HeroEstimateFunnelProps) {
  const pathname = usePathname();
  const { lang, landingVariant, funnelVariant, isPreview } = useApp();
  const isModern = variant === "modern";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPropId, setSelectedPropId] = useState<PropertyOptionId>("house");
  const [cityId, setCityId] = useState<string>(NORWAY_CITIES[0].id);
  const [areaId, setAreaId] = useState<string>(NORWAY_CITIES[0].neighborhoods[0].id);
  const [areaSqm, setAreaSqm] = useState<number>(160);
  const [timeline, setTimeline] = useState<TimelineOptionId>("3-6-months");

  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [previewSubmitted, setPreviewSubmitted] = useState<boolean>(false);

  const sentStepsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const { isNew } = getOrCreateSessionId();
    captureAttribution(pathname, isNew);
  }, [pathname]);

  const selectedOption =
    PROPERTY_OPTIONS.find((opt) => opt.id === selectedPropId) || PROPERTY_OPTIONS[0];
  const currentCity =
    NORWAY_CITIES.find((c) => c.id === cityId) || NORWAY_CITIES[0];
  const currentArea =
    currentCity.neighborhoods.find((n) => n.id === areaId) ||
    currentCity.neighborhoods[0];
  const isCabin = selectedOption.id === "cabin";

  const pricePerM2 = isCabin
    ? currentCity.cabinRegionPriceM2
    : currentArea.housePriceM2;
  const midpoint = pricePerM2 * areaSqm;
  const round50k = (val: number) => Math.max(500_000, Math.round(val / 50_000) * 50_000);
  const estimateLow = round50k(midpoint * 0.9);
  const estimateHigh = round50k(midpoint * 1.1);

  const emitStep = (stepKey: string) => {
    if (isPreview || isTrackingDisabled()) return;
    if (sentStepsRef.current.has(stepKey)) return;
    sentStepsRef.current.add(stepKey);

    sendTrackEvent({
      type: "funnel_step",
      path: pathname,
      landing_variant: landingVariant,
      funnel_variant: funnelVariant,
      routed: false,
      source,
      step: stepKey,
    });

    if (getConsent().analytics) {
      sendGaEvent("funnel_step", {
        step: stepKey,
        form_variant: funnelVariant,
        source,
        routed: false,
      });
    }
  };

  const handleSelectProperty = (opt: PropertyOption) => {
    setSelectedPropId(opt.id);
    setAreaSqm(opt.defaultSqm);
    setErrorMsg("");
    emitStep("step_1_property");
    setStep(2);
  };

  const handleCityChange = (nextCityId: string) => {
    setCityId(nextCityId);
    const found = NORWAY_CITIES.find((c) => c.id === nextCityId);
    if (found && found.neighborhoods.length > 0) {
      setAreaId(found.neighborhoods[0].id);
    }
  };

  const handleContinueStep2 = () => {
    setErrorMsg("");
    emitStep("step_2_details");
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const digits = trimmedPhone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setErrorMsg(
        lang === "no"
          ? "Skriv inn navnet ditt (minst 2 tegn)."
          : "Please enter your name (at least 2 characters)."
      );
      return;
    }

    if (digits.length < 8) {
      setErrorMsg(
        lang === "no"
          ? "Oppgi et gyldig telefonnummer (minst 8 sifre)."
          : "Please enter a valid phone number (at least 8 digits)."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const { sessionId, isNew } = getOrCreateSessionId();
      const attr = captureAttribution(pathname, isNew);
      const visitorId = getOrCreateVisitorId();
      const conversionId =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          website,
          propertyType: selectedOption.apiType,
          size: `${areaSqm} m²`,
          city: currentCity.name,
          area: isCabin ? currentCity.regionNo : currentArea.name,
          timeline,
          source,
          landingPage: attr.landingPage,
          landingVariant,
          formVariant: funnelVariant,
          routed: false,
          sessionId,
          visitorId,
          referrer: attr.referrer,
          utmSource: attr.utmSource,
          utmMedium: attr.utmMedium,
          utmCampaign: attr.utmCampaign,
          gclid: attr.gclid,
          gbraid: attr.gbraid,
          wbraid: attr.wbraid,
          conversionId,
          lang,
          details: {
            heroFunnel: true,
            propertySubType: selectedOption.id,
            areaSqm,
            estimateLow,
            estimateHigh,
            pricePerM2,
          },
        }),
      });

      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(
          errData.error ||
            (lang === "no"
              ? "Kunne ikke sende inn forespørselen. Prøv igjen."
              : "Could not submit your request. Please try again.")
        );
        return;
      }

      emitStep("submit");

      if (getConsent().analytics && !isPreview) {
        setGoogleAdsEnhancedUserData({ phone: trimmedPhone });
        sendGaEvent("generate_lead", {
          source,
          landing_page: attr.landingPage,
          landing_variant: landingVariant,
          form_variant: funnelVariant,
          routed: false,
          property_type: selectedOption.apiType,
          city: currentCity.name,
          transaction_id: conversionId,
        });
      }

      if (isPreview) {
        setPreviewSubmitted(true);
        return;
      }

      try {
        sessionStorage.setItem(
          "kr_last_lead",
          JSON.stringify({
            name: trimmedName,
            phone: trimmedPhone,
            location: isCabin
              ? `${currentCity.name} (${currentCity.regionNo})`
              : `${currentCity.name} — ${currentArea.name}`,
            property: `${lang === "no" ? selectedOption.titleNo : selectedOption.titleEn} · ${areaSqm} m²`,
            returnTo: pathname,
            conversionId,
          })
        );
      } catch {
        // Ignore storage errors in private browsing.
      }

      window.location.assign(buildTakkUrl(attr));
    } catch {
      setErrorMsg(
        lang === "no"
          ? "Nettverksfeil. Sjekk tilkoblingen og prøv igjen."
          : "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const cardClass = isModern
    ? "rounded-2xl border border-[#B8C2AE] bg-[#FFFFFF]/95 backdrop-blur-md p-5 sm:p-6 shadow-[0_20px_50px_rgba(24,22,20,0.12)] text-[#1D281C]"
    : "rounded-none border border-[#BFBFBD] bg-[#FFFFFF]/95 backdrop-blur-md p-5 sm:p-6 shadow-[0_20px_50px_rgba(24,22,20,0.14)] text-[#292823]";

  const borderHairline = isModern ? "border-[#DCE2D4]" : "border-[#DCE2CF]";
  const accentText = isModern ? "text-[#243323]" : "text-[#5D726A]";
  const mutedText = isModern ? "text-[#495647]" : "text-[#5A5954]";
  const primaryTitle = isModern ? "text-[#1D281C]" : "text-[#000000]";
  const progressActive = isModern ? "bg-[#243323]" : "bg-[#5D726A]";
  const progressIdle = isModern ? "bg-[#DCE2D4]" : "bg-[#DCE2CF]";

  const primaryBtnClass = isModern
    ? "min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#243323] hover:bg-[#172216] active:scale-[0.985] text-[#FFFFFF] text-[13px] font-semibold transition-all cursor-pointer disabled:opacity-55"
    : "min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none bg-[#B8C49E] hover:bg-[#C5D0AF] active:scale-[0.985] border border-[#5D726A] text-[#000000] text-[13px] font-semibold transition-all cursor-pointer disabled:opacity-55";

  const selectClass = isModern
    ? "w-full min-h-[42px] px-3 py-2 text-[14px] font-medium bg-[#F4F5F0] border border-[#B8C2AE] focus:border-[#243323] focus:outline-none rounded-xl text-[#1D281C] cursor-pointer"
    : "w-full min-h-[42px] px-3 py-2 text-[14px] font-medium bg-[#EDF0E7]/50 border border-[#BFBFBD] focus:border-[#5D726A] focus:outline-none rounded-none text-[#000000] cursor-pointer";

  const inputClass = isModern
    ? "w-full min-h-[44px] px-3 py-2 text-[16px] sm:text-[14px] bg-[#F4F5F0] border border-[#B8C2AE] focus:border-[#243323] focus:outline-none rounded-xl text-[#1D281C]"
    : "w-full min-h-[44px] px-3 py-2 text-[16px] sm:text-[14px] bg-[#EDF0E7]/40 border border-[#BFBFBD] focus:border-[#5D726A] focus:outline-none rounded-none text-[#000000]";

  return (
    <aside
      aria-label={
        lang === "no"
          ? "60-sekunders verdivurdering"
          : "60-second property value estimate"
      }
      className={cardClass}
    >
      {/* Top Mono Meta Row */}
      <div
        className={`pb-3 border-b ${borderHairline} flex items-center justify-between gap-2`}
      >
        <span
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${accentText}`}
        >
          {lang === "no" ? "60-SEKUNDERS ESTIMAT" : "60-SECOND ESTIMATE"}
        </span>
        <span className={`font-mono text-[11px] tabular-nums ${mutedText}`}>
          {lang === "no" ? `Steg ${step} / 3` : `Step ${step} / 3`}
        </span>
      </div>

      {/* Card Header */}
      <div className="pt-3.5">
        <h2
          className={`text-[20px] sm:text-[22px] font-semibold tracking-tight leading-snug ${primaryTitle}`}
        >
          {lang === "no"
            ? "Beregn boligverdien din"
            : "Estimate your property value"}
        </h2>
        <p className={`mt-1 text-[13px] leading-relaxed ${mutedText}`}>
          {lang === "no"
            ? "Få et veiledende prisspenn i kr og gratis verdivurdering fra lokal megler."
            : "Get an instant NOK value range and a free valuation from a local agent."}
        </p>

        {/* 3-Segment Progress Bar */}
        <div className="mt-3.5 flex gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`h-[2px] flex-1 transition-colors ${
                idx <= step ? progressActive : progressIdle
              }`}
            />
          ))}
        </div>
      </div>

      {/* Preview Mode Confirmation */}
      {previewSubmitted ? (
        <div className="mt-4 space-y-3">
          <div
            className={`p-4 border ${borderHairline} ${
              isModern ? "rounded-xl bg-[#E7ECE0]" : "bg-[#EDF0E7]"
            } space-y-1.5`}
          >
            <div className="flex items-center gap-2 font-semibold text-[15px]">
              <CheckMarkIcon className={`w-4 h-4 ${accentText}`} />
              <span>
                {lang === "no"
                  ? "Forhåndsvisning: Forespørsel registrert"
                  : "Preview mode: Request captured"}
              </span>
            </div>
            <p className={`text-[13px] ${mutedText}`}>
              {lang === "no"
                ? "I produksjon blir besøkende sendt direkte til /takk med sporing aktivert."
                : "In production, visitors are redirected directly to /takk with conversion tracking."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setPreviewSubmitted(false);
              setStep(1);
            }}
            className={`text-[13px] font-medium underline underline-offset-4 ${accentText} cursor-pointer`}
          >
            {lang === "no" ? "Start på nytt" : "Reset estimator"}
          </button>
        </div>
      ) : step === 1 ? (
        /* STEP 1 / 3: 2x2 Tap Cards (Auto-advances on click) */
        <div className="mt-4">
          <p className={`text-[13px] font-medium ${primaryTitle}`}>
            {lang === "no"
              ? "Hva vurderer du å selge?"
              : "What are you considering selling?"}
          </p>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {PROPERTY_OPTIONS.map((opt) => {
              const active = opt.id === selectedPropId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectProperty(opt)}
                  aria-pressed={active}
                  className={`p-3 text-left transition-all active:scale-[0.98] cursor-pointer border ${
                    isModern ? "rounded-xl" : "rounded-none"
                  } ${
                    active
                      ? isModern
                        ? "border-[#243323] bg-[#E7ECE0]"
                        : "border-[#5D726A] bg-[#DCE2CF]/70"
                      : isModern
                      ? "border-[#DCE2D4] bg-[#F4F5F0] hover:border-[#B8C2AE]"
                      : "border-[#DCE2CF] bg-[#EDF0E7]/45 hover:border-[#5D726A]"
                  }`}
                >
                  <span
                    className={`block text-[13px] sm:text-[14px] font-semibold leading-snug ${primaryTitle}`}
                  >
                    {lang === "no" ? opt.titleNo : opt.titleEn}
                  </span>
                  <span className={`mt-0.5 block text-[11px] leading-snug ${mutedText}`}>
                    {lang === "no" ? opt.subNo : opt.subEn}
                  </span>
                </button>
              );
            })}
          </div>

          <Link
            href="/verktoy/pris-per-m2"
            className={`mt-3.5 inline-flex items-center gap-1.5 text-[12px] font-medium ${accentText} hover:underline underline-offset-4`}
          >
            <ScaleMeasureIcon className="w-3.5 h-3.5 shrink-0" />
            <span>
              {lang === "no"
                ? "Tilpass i full m²-kalkulator"
                : "Customize in full m² calculator"}
            </span>
          </Link>
        </div>
      ) : step === 2 ? (
        /* STEP 2 / 3: City, Area, Floor Area Slider & Timeline */
        <div className="mt-4 space-y-3.5">
          <div
            className={`grid grid-cols-1 ${
              isCabin ? "" : "sm:grid-cols-2"
            } gap-2.5`}
          >
            <div>
              <label
                htmlFor={`${source}-city`}
                className={`block text-[12px] font-medium mb-1 ${mutedText}`}
              >
                {lang === "no" ? "Kommune / by" : "Municipality / city"}
              </label>
              <select
                id={`${source}-city`}
                value={cityId}
                onChange={(e) => handleCityChange(e.target.value)}
                className={selectClass}
              >
                {NORWAY_CITIES.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>

            {!isCabin ? (
              <div>
                <label
                  htmlFor={`${source}-area`}
                  className={`block text-[12px] font-medium mb-1 ${mutedText}`}
                >
                  {lang === "no" ? "Bydel / område" : "Neighborhood"}
                </label>
                <select
                  id={`${source}-area`}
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
            ) : null}
          </div>

          {/* Floor Area Slider */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor={`${source}-sqm`}
                className={`text-[12px] font-medium ${mutedText}`}
              >
                {lang === "no"
                  ? `Bruksareal (${selectedOption.titleNo})`
                  : `Floor area (${selectedOption.titleEn})`}
              </label>
              <output
                htmlFor={`${source}-sqm`}
                className={`font-mono text-[15px] font-semibold tabular-nums ${accentText}`}
              >
                {areaSqm} m²
              </output>
            </div>
            <input
              id={`${source}-sqm`}
              type="range"
              min={selectedOption.minSqm}
              max={selectedOption.maxSqm}
              step={selectedOption.stepSqm}
              value={areaSqm}
              onChange={(e) => setAreaSqm(Number(e.target.value))}
              style={
                {
                  "--attr-min": selectedOption.minSqm,
                  "--attr-max": selectedOption.maxSqm,
                  "--control-value": areaSqm,
                } as React.CSSProperties
              }
              className={isModern ? "nm-slider" : "kr-slider"}
            />
            <div
              className={`flex justify-between font-mono text-[11px] tabular-nums ${mutedText} -mt-1`}
            >
              <span>{selectedOption.minSqm} m²</span>
              <span>{selectedOption.maxSqm} m²</span>
            </div>
          </div>

          {/* Timeline Selector */}
          <div>
            <span className={`block text-[12px] font-medium mb-1.5 ${mutedText}`}>
              {lang === "no" ? "Ønsket tidspunkt" : "Target timeline"}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {TIMELINE_OPTIONS.map((tOpt) => {
                const active = timeline === tOpt.id;
                return (
                  <button
                    key={tOpt.id}
                    type="button"
                    onClick={() => setTimeline(tOpt.id)}
                    aria-pressed={active}
                    className={`min-h-[38px] px-2 py-1.5 text-[12px] font-medium border transition-colors cursor-pointer ${
                      isModern ? "rounded-lg" : "rounded-none"
                    } ${
                      active
                        ? isModern
                          ? "border-[#243323] bg-[#E7ECE0] text-[#1D281C] font-semibold"
                          : "border-[#5D726A] bg-[#DCE2CF] text-[#000000] font-semibold"
                        : isModern
                        ? "border-[#DCE2D4] bg-[#F4F5F0] text-[#495647] hover:border-[#B8C2AE]"
                        : "border-[#DCE2CF] bg-[#EDF0E7]/45 text-[#5A5954] hover:border-[#5D726A]"
                    }`}
                  >
                    {lang === "no" ? tOpt.labelNo : tOpt.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 Footer Actions */}
          <div className="pt-1 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`inline-flex items-center gap-1.5 min-h-[40px] text-[13px] font-medium ${mutedText} hover:underline underline-offset-4 cursor-pointer`}
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>{lang === "no" ? "Tilbake" : "Back"}</span>
            </button>
            <button
              type="button"
              onClick={handleContinueStep2}
              className={primaryBtnClass}
            >
              <span>{lang === "no" ? "Se verdiestimat" : "Continue"}</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* STEP 3 / 3: Instant NOK Estimate Band + Phone-Only Lead Capture */
        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
          {/* Estimate Band Box */}
          <div
            className={`p-3.5 border ${borderHairline} ${
              isModern ? "rounded-xl bg-[#F4F5F0]" : "bg-[#EDF0E7]/65"
            }`}
          >
            <span
              className={`block font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${mutedText}`}
            >
              {lang === "no"
                ? "VEILEDENDE VERDIESTIMAT (2026)"
                : "ESTIMATED VALUE BAND (2026)"}
            </span>
            <p
              className={`mt-1 font-mono text-[17px] sm:text-[19px] font-semibold tabular-nums ${primaryTitle}`}
            >
              {`${formatNok(estimateLow)} – ${formatNok(estimateHigh)}`}
            </p>
            <p className={`mt-1 text-[12px] ${mutedText}`}>
              {isCabin
                ? lang === "no"
                  ? `Veiledende regionssnitt: ${currentCity.regionNo} (${areaSqm} m²)`
                  : `Regional benchmark: ${currentCity.regionEn} (${areaSqm} m²)`
                : lang === "no"
                ? `Snitt salgstid i ${currentArea.name}: ${currentArea.avgDaysToSell} dager`
                : `Avg. time to sell in ${currentArea.name}: ${currentArea.avgDaysToSell} days`}
            </p>
          </div>

          {/* 2-Column Lead Capture Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor={`${source}-name`}
                className={`block text-[12px] font-medium mb-1 ${mutedText}`}
              >
                {lang === "no" ? "Ditt navn" : "Your name"}
              </label>
              <input
                id={`${source}-name`}
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Henrik Solberg"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={`${source}-phone`}
                className={`block text-[12px] font-medium mb-1 ${mutedText}`}
              >
                {lang === "no" ? "Telefonnummer" : "Phone number"}
              </label>
              <input
                id={`${source}-phone`}
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="900 12 345"
                className={inputClass}
              />
            </div>
          </div>

          {/* Honeypot */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
          />

          {errorMsg && (
            <p
              role="alert"
              className="text-[12px] font-medium text-[#BA5B3E] leading-snug"
            >
              {errorMsg}
            </p>
          )}

          {/* Step 3 Footer Actions */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setErrorMsg("");
                setStep(2);
              }}
              className={`inline-flex items-center gap-1.5 min-h-[40px] text-[13px] font-medium ${mutedText} hover:underline underline-offset-4 cursor-pointer`}
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>{lang === "no" ? "Tilbake" : "Back"}</span>
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={primaryBtnClass}
            >
              <span>
                {isSubmitting
                  ? lang === "no"
                    ? "Sender..."
                    : "Sending..."
                  : lang === "no"
                  ? "Få gratis verdivurdering"
                  : "Get Free Valuation"}
              </span>
              {!isSubmitting && <ArrowRightIcon className="w-3.5 h-3.5" />}
            </button>
          </div>

          <p className={`text-[11px] leading-snug ${mutedText}`}>
            {lang === "no"
              ? "Veiledende estimat (SSB & Eiendom Norge). 100 % gratis og uforpliktende verdivurdering fra lokale meglere."
              : "Indicative estimate (SSB & Eiendom Norge). 100% free, non-binding valuation from local agents."}
          </p>
        </form>
      )}
    </aside>
  );
}
