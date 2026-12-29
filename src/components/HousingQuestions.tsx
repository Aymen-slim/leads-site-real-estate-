import Link from "next/link";
import groups from "@/data/housingQuestions.json";

export function HousingQuestions() {
  return (
    <section id="sporsmal" aria-labelledby="sporsmal-tittel" className="scroll-mt-28 border-t border-[#DCE2CF]">
      <div className="kr-container py-10 sm:py-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-28 space-y-4">
            <p className="text-[13px] uppercase font-semibold tracking-wide text-[#5D726A]">
              Oppdatert 29. desember 2026
            </p>
            <h2 id="sporsmal-tittel" className="kr-h2-serif">20 spørsmål om bolig og salg</h2>
            <p className="leading-relaxed">
              Velg et tema for å finne svar, regneeksempler og kilder.
              Prisene fra enkeltleverandører kan endre seg.
            </p>
            <nav aria-label="Spørsmål etter tema" className="divide-y divide-[#DCE2CF] border-y border-[#DCE2CF]">
              {groups.map(group => (
                <a key={group.id} href={`#tema-${group.id}`} className="flex justify-between items-center gap-3 py-3 text-[#234A39] font-medium hover:underline underline-offset-4">
                  {group.label}<span aria-hidden="true">↓</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="space-y-10 min-w-0">
          {groups.map(group => (
            <div key={group.id} id={`tema-${group.id}`} className="scroll-mt-28">
              <h3 className="font-serif text-[25px] sm:text-[29px] mb-3">{group.label}</h3>
              <div className="divide-y divide-[#DCE2CF] border-y border-[#DCE2CF]">
                {group.items.map((item, index) => (
                  <details key={item.slug} open={index === 0} className="group">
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
