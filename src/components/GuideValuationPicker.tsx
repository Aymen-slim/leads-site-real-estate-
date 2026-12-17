"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckMarkIcon } from "@/components/Icons";

type ScenarioId = "sell" | "refinance" | "estate" | "tax";

interface ScenarioOption {
  id: ScenarioId;
  label: string;
  recommendation: string;
  typicalPrice: string;
  bankApproved: string;
  summary: string;
  tip: string;
  toolHref: string;
  toolLabel: string;
  ctaHref: string;
  ctaLabel: string;
}

const SCENARIOS: ScenarioOption[] = [
  {
    id: "sell",
    label: "Skal selge bolig eller hytte",
    recommendation: "Gratis verdivurdering fra 2–3 lokale meglere",
    typicalPrice: "0 kr (uforpliktende)",
    bankApproved: "Holder til salgsplanlegging — E-takst trengs kun ved mellomfinansiering",
    summary:
      "Når du planlegger salg innen 2–12 måneder tilbyr nesten alle meglerkontorer gratis befaring og verdivurdering. Inviter 2–3 lokale meglere så ser du både realistisk prisspenn og hvem som gir best provisjon og salgsplan.",
    tip: "Be alltid megleren vise tre konkrete referansesalg i nærheten som begrunner prisantydningen.",
    toolHref: "/verktoy/pris-per-m2",
    toolLabel: "Sjekk veiledende m²-pris først",
    ctaHref: "/koble-til-megler?source=guide-verdivurdering-picker",
    ctaLabel: "Bestill gratis verdivurdering",
  },
  {
    id: "refinance",
    label: "Refinansiere boliglån i banken",
    recommendation: "Bankgodkjent E-takst (Eiendomsverdi)",
    typicalPrice: "2 000 – 5 000 kr inkl. mva.",
    bankApproved: "Ja — påkrevd av norske banker (gyldig ca. 6 mnd.)",
    summary:
      "Skal du reforhandle boliglånsrenten, øke lånerammen eller slette kausjonist uten å selge, krever banken en skriftlig E-takst med fysisk befaring og minimum fire bilder registrert i Eiendomsverdi.",
    tip: "Spør skriftlig før befaring om meglerkontoret trekker prisen for E-takst fra honoraret dersom du selger innen 6–12 måneder.",
    toolHref: "/verktoy/mellomfinansiering",
    toolLabel: "Beregn lån og egenkapital",
    ctaHref: "/koble-til-megler?source=guide-etakst-refinance",
    ctaLabel: "Få pris på E-takst fra lokal megler",
  },
  {
    id: "estate",
    label: "Arveoppgjør eller kjøpe ut samboer",
    recommendation: "Skriftlig E-takst (gjerne snitt av 2 uavhengige)",
    typicalPrice: "2 500 – 5 000 kr per vurdering",
    bankApproved: "Ja — brukes både av bank, Skatteetaten og ved privat skifte",
    summary:
      "Ved skifte mellom søsken eller utkjøp av samboer gir en nøytral E-takst et etterprøvbart markedsgrunnlag. Ved arvefall dokumenterer den også oppregulert inngangsverdi overfor Skatteetaten (§ 9-7).",
    tip: "Ved uenighet om verdi er det vanlig å bestille to uavhengige E-takster og bruke gjennomsnittet som oppgjørspris.",
    toolHref: "/verktoy/kjope-ut-samboer",
    toolLabel: "Åpne utkjøps- og arvekalkulator",
    ctaHref: "/koble-til-megler?source=guide-etakst-estate",
    ctaLabel: "Bestill nøytral lokal vurdering",
  },
  {
    id: "tax",
    label: "Klage på eiendomsskatt eller formuesverdi",
    recommendation: "E-takst eller skriftlig verdivurdering fra megler",
    typicalPrice: "2 000 – 4 500 kr",
    bankApproved: "Godkjent dokumentasjon hos Skatteetaten og kommunene",
    summary:
      "Ligger Skatteetatens beregnede boligverdi eller kommunens eiendomsskattetakst over reell markedsverdi, kan du bruke en fersk E-takst eller skriftlig meglervurdering til å få nedjustert grunnlaget.",
    tip: "Husk 6 ukers klagefrist ved kommunal taksering — ved Skatteetatens boligverdi endrer du grunnlaget direkte i skattemeldingen.",
    toolHref: "/verktoy/eiendomsskatt",
    toolLabel: "Sjekk eiendomsskatt i din kommune",
    ctaHref: "/koble-til-megler?source=guide-etakst-tax",
    ctaLabel: "Be lokal megler om verdivurdering",
  },
];

export function GuideValuationPicker() {
  const [selectedId, setSelectedId] = useState<ScenarioId>("sell");
  const current = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  return (
    <section
      aria-label="Hva trenger du — gratis verdivurdering eller E-takst?"
      className="bg-[#FFFFFF] border-2 border-[#5D726A] p-5 sm:p-8 space-y-5"
    >
      <div className="space-y-1.5">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#5D726A]">
          Rask sjekk (2026) · 1 trykk
        </p>
        <h2 className="kr-h3">
          Trenger du gratis verdivurdering eller betalt E-takst?
        </h2>
        <p className="text-[15px] text-[#292823]">
          Velg situasjonen din under for å se hva du faktisk trenger og hva det koster.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="tablist" aria-label="Velg situasjon">
        {SCENARIOS.map((opt) => {
          const active = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(opt.id)}
              className={`min-h-[58px] px-4 py-3 border-2 text-left text-[15px] sm:text-[16px] font-semibold flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                active
                  ? "bg-[#DCE2CF] border-[#5D726A] text-[#000000]"
                  : "bg-[#F8FAF9] border-[#BFBFBD] hover:border-[#5D726A] text-[#292823]"
              }`}
            >
              <span>{opt.label}</span>
              {active && <CheckMarkIcon className="w-5 h-5 text-[#5D726A] shrink-0" />}
            </button>
          );
        })}
      </div>

      <div className="bg-[#EDF0E7] border border-[#DCE2CF] p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-3.5">
            <span className="block text-[12px] font-semibold uppercase tracking-wide text-[#5D726A]">
              Anbefalt dokument
            </span>
            <span className="mt-1 block text-[15px] font-semibold text-[#000000]">
              {current.recommendation}
            </span>
          </div>
          <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-3.5">
            <span className="block text-[12px] font-semibold uppercase tracking-wide text-[#5D726A]">
              Typisk pris (2026)
            </span>
            <span className="mt-1 block text-[16px] font-semibold text-[#000000] tabular-nums">
              {current.typicalPrice}
            </span>
          </div>
          <div className="bg-[#FFFFFF] border border-[#DCE2CF] p-3.5">
            <span className="block text-[12px] font-semibold uppercase tracking-wide text-[#5D726A]">
              Godkjent av bank?
            </span>
            <span className="mt-1 block text-[14px] font-medium text-[#292823]">
              {current.bankApproved}
            </span>
          </div>
        </div>

        <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#292823]">
          {current.summary}
        </p>

        <p className="text-[14px] text-[#292823] bg-[#FFF7D4] border border-[#5D726A] px-4 py-2.5">
          <strong className="font-semibold text-[#000000]">Tips: </strong>
          {current.tip}
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href={current.ctaHref}
            rel="nofollow"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#B8C49E] hover:bg-[#C5D0AF] text-[#000000] text-[15px] font-medium transition-colors"
          >
            <span>{current.ctaLabel}</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
          <Link
            href={current.toolHref}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FFFFFF] border border-[#5D726A] hover:bg-[#DCE2CF]/50 text-[#000000] text-[15px] font-medium transition-colors"
          >
            <span>{current.toolLabel}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
