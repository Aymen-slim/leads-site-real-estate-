"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { CheckMarkIcon } from "@/components/Icons";
import { getConsent } from "@/lib/consent";
import { reportGoogleAdsConversion } from "@/lib/ga";

interface SavedLeadSummary {
  name?: string;
  phone?: string;
  location?: string;
  property?: string;
  returnTo?: string;
  conversionId?: string;
}

export function ThankYouClient() {
  const { lang, isModern, isPreview, t } = useApp();
  const [summary, setSummary] = useState<SavedLeadSummary | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("kr_last_lead");
      if (raw) {
        const parsed = JSON.parse(raw) as SavedLeadSummary;
        setSummary(parsed);
        if (!isPreview) {
          reportGoogleAdsConversion({
            transactionId: parsed.conversionId || null,
            phone: parsed.phone || null,
            consented: getConsent().analytics,
          });
        }
      }
    } catch {
      // Ignore storage errors.
    }
  }, [isPreview]);

  const backHref =
    summary?.returnTo && summary.returnTo.startsWith("/")
      ? summary.returnTo
      : "/koble-til-megler";

  if (isModern) {
    return (
      <main className="bg-[#F8FAF9] min-h-[calc(100vh-140px)] py-10 px-4 sm:py-16 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="nm-card p-6 sm:p-10">
            <div role="status" aria-live="polite" className="py-4 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#E6F2EC] text-[#147A53] flex items-center justify-center mx-auto">
                <CheckMarkIcon className="w-9 h-9" />
              </div>
              <h1 className="nm-h2">{t.funnel.successTitle}</h1>
              <p className="nm-body-lg max-w-xl mx-auto">{t.funnel.successSub}</p>

              {summary && (summary.name || summary.phone || summary.location) && (
                <div className="max-w-lg mx-auto bg-[#F8FAF9] border border-[#DCE5DF] rounded-xl p-5 text-left space-y-2.5 text-[17px]">
                  {summary.name && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B4D44]">
                        {lang === "no" ? "Navn:" : "Name:"}
                      </span>
                      <span className="font-semibold text-[#121C17]">{summary.name}</span>
                    </div>
                  )}
                  {summary.phone && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B4D44]">
                        {lang === "no" ? "Telefon:" : "Phone:"}
                      </span>
                      <span className="font-semibold text-[#121C17] tabular-nums whitespace-nowrap">
                        {summary.phone}
                      </span>
                    </div>
                  )}
                  {summary.location && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B4D44]">
                        {lang === "no" ? "Område:" : "Location:"}
                      </span>
                      <span className="font-semibold text-[#0F3D2E] text-right">
                        {summary.location}
                      </span>
                    </div>
                  )}
                  {summary.property && (
                    <div className="flex justify-between gap-4">
                      <span className="text-[#3B4D44]">
                        {lang === "no" ? "Eiendom:" : "Property:"}
                      </span>
                      <span className="font-semibold text-[#121C17] text-right">
                        {summary.property}
                      </span>
                    </div>
                  )}
                </div>
              )}

              <Link href={backHref} className="nm-btn-primary inline-flex items-center justify-center">
                {t.funnel.resetBtn}
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#FFFFFF] min-h-[calc(100vh-140px)] py-10 px-4 sm:py-14 sm:px-6 lg:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#FFFFFF] border border-[#DCE2CF] rounded-none p-6 sm:p-10 lg:p-12">
          <div role="status" aria-live="polite" className="py-4 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#B8C49E] text-[#000000] border border-[#5D726A] flex items-center justify-center mx-auto">
              <CheckMarkIcon className="w-9 h-9" />
            </div>
            <h1 className="kr-h2-serif">{t.funnel.successTitle}</h1>
            <p className="kr-body-lg max-w-xl mx-auto">{t.funnel.successSub}</p>

            {summary && (summary.name || summary.phone || summary.location) && (
              <div className="max-w-lg mx-auto bg-[#EDF0E7] border border-[#5D726A] rounded-none p-5 text-left space-y-2 text-lg">
                {summary.name && (
                  <div className="flex justify-between gap-4">
                    <span className="font-normal text-[#292823]">
                      {lang === "no" ? "Navn:" : "Name:"}
                    </span>
                    <span className="font-medium text-[#000000]">{summary.name}</span>
                  </div>
                )}
                {summary.phone && (
                  <div className="flex justify-between gap-4">
                    <span className="font-normal text-[#292823]">
                      {lang === "no" ? "Telefon:" : "Phone:"}
                    </span>
                    <span className="font-medium text-[#000000] tabular-nums">
                      {summary.phone}
                    </span>
                  </div>
                )}
                {summary.location && (
                  <div className="flex justify-between gap-4">
                    <span className="font-normal text-[#292823]">
                      {lang === "no" ? "Område:" : "Location:"}
                    </span>
                    <span className="font-medium text-[#000000] text-right">
                      {summary.location}
                    </span>
                  </div>
                )}
                {summary.property && (
                  <div className="flex justify-between gap-4">
                    <span className="font-normal text-[#292823]">
                      {lang === "no" ? "Eiendom:" : "Property:"}
                    </span>
                    <span className="font-medium text-[#000000] text-right">
                      {summary.property}
                    </span>
                  </div>
                )}
              </div>
            )}

            <Link
              href={backHref}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-none bg-[#B8C49E] hover:bg-[#C5D0AF] border border-[#5D726A] text-[#000000] text-lg font-medium"
            >
              {t.funnel.resetBtn}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
