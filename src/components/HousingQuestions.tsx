"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type questions from "@/data/housingQuestions.json";

function normalize(text: string) {
  return text.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "o")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[-–]/g, " ");
}

export function HousingQuestions({ groups, count }: { groups: typeof questions; count: number }) {
  const [query, setQuery] = useState("");
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const filtered = groups.map(group => ({
    ...group,
    items: group.items.filter(item => {
      if (!words.length) return true;
      const text = normalize([item.question, item.answer, item.detail].join(" "));
      return words.every(word => text.includes(word));
    }),
  })).filter(group => group.items.length);
  const matches = filtered.reduce((sum, group) => sum + group.items.length, 0);

  useEffect(() => {
    function revealAnswer() {
      if (!location.hash.startsWith("#svar-")) return;
      const answer = document.getElementById(location.hash.slice(1));
      const details = answer?.closest("details");
      if (details) {
        details.open = true;
        details.scrollIntoView({ block: "start" });
      }
    }
    revealAnswer();
    window.addEventListener("hashchange", revealAnswer);
    return () => window.removeEventListener("hashchange", revealAnswer);
  }, []);

  return (
    <section id="sporsmal" aria-labelledby="sporsmal-tittel" className="scroll-mt-28 border-t border-[#DCE2CF]">
      <div className="kr-container py-10 sm:py-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto space-y-4">
            <p className="text-[13px] uppercase font-semibold tracking-wide text-[#5D726A]">
              Oppdatert 29. desember 2026
            </p>
            <h2 id="sporsmal-tittel" className="kr-h2-serif">{count} spørsmål om bolig og salg</h2>
            <p className="leading-relaxed">
              Velg et tema for å finne svar, regneeksempler og kilder.
              Prisene fra enkeltleverandører kan endre seg.
            </p>
            <div className="space-y-2">
              <label className="block font-semibold" htmlFor="sok-sporsmal">Søk i spørsmål og svar</label>
              <input
                type="search"
                id="sok-sporsmal"
                className="w-full min-h-12 border border-[#5D726A] bg-white px-3 py-3 text-base focus:outline-2 focus:outline-offset-2 focus:outline-[#234A39]"
                placeholder="Prøv «Drammen» eller «tinglysing»"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              <div className="flex justify-between items-center text-sm text-[#40594C]">
                <span role="status">{matches} av {count} spørsmål</span>
                {query && <button type="button" onClick={() => setQuery("")} className="underline underline-offset-4 py-1">Vis alle</button>}
              </div>
            </div>
            <nav aria-label="Spørsmål etter tema" className="divide-y divide-[#DCE2CF] border-y border-[#DCE2CF]">
              {filtered.map(group => (
                <a key={group.id} href={`#tema-${group.id}`} className="flex justify-between items-center gap-3 py-3 text-[#234A39] font-medium hover:underline underline-offset-4">
                  {group.label}<span aria-hidden="true" className="shrink-0 text-sm">{group.items.length} ↓</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="space-y-10 min-w-0">
          {!matches && <p className="py-5">Ingen treff. Prøv et kortere søkeord eller velg «Vis alle».</p>}
          {filtered.map(group => (
            <div key={group.id} id={`tema-${group.id}`} className="scroll-mt-28">
              <h3 className="font-serif text-[25px] sm:text-[29px] mb-3">{group.label}</h3>
              <div className="divide-y divide-[#DCE2CF] border-y border-[#DCE2CF]">
                {group.items.map((item, index) => (
                  <details key={item.slug} open={index === 0 || matches === 1} className="group scroll-mt-28">
                    <summary className="flex justify-between items-center gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[17px] sm:text-[18px] leading-snug font-semibold text-[#183D2D] hover:underline underline-offset-4">
                      {item.question}
                      <span aria-hidden="true" className="shrink-0 text-2xl font-normal group-open:rotate-45">+</span>
                    </summary>
                    <div id={`svar-${item.slug}`} className="scroll-mt-48 space-y-3 pb-6 leading-relaxed text-[16px] sm:text-[17px]">
                      <p>{item.answer}</p>
                      <p>{item.detail}</p>
                      {item.url && (
                        <Link href={item.url} className="inline-block text-[#234A39] underline underline-offset-4 font-medium">
                          {item.text}
                        </Link>
                      )}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-[#40594C]">
                        <span>{item.sources.length > 1 ? "Kilder" : "Kilde"}</span>
                        {item.sources.map(([name, href]) => (
                          <a key={href} href={href} className="underline underline-offset-4 hover:text-black">{name}</a>
                        ))}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
              <a href="#sporsmal" className="inline-block pt-4 lg:hidden text-[15px] text-[#234A39] underline underline-offset-4">Tilbake til temaene</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
