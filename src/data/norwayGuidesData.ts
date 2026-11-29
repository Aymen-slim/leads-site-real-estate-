// Structured Norwegian seller pillar guides for VurderBoligen (https://vurderboligen.no).
// Grounded in official 2026 Norwegian authorities: Skatteetaten, Kartverket, SSB,
// Lovdata, Forbrukerrådet, Eiendom Norge, DiBK og Byggstart.

export interface GuideKeyFact {
  label: string;
  value: string;
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface GuideFaqItem {
  question: string;
  answer: string;
}

export interface GuideSourceRef {
  name: string;
  detail: string;
  url: string;
}

export interface GuideEntry {
  slug: string;
  categoryLabel: string;
  shortTitleNo: string;
  titleNo: string;
  subtitleNo: string;
  seoTitleNo: string;
  seoDescNo: string;
  seoKeywordsNo: string[];
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  updatedLabelNo: string;
  authorName: string;
  authorRole: string;
  summaryNo: string;
  keyFacts: GuideKeyFact[];
  sections: GuideSection[];
  faqs: GuideFaqItem[];
  sources: GuideSourceRef[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
  ctaHeadlineNo: string;
  ctaBodyNo: string;
  ctaButtonNo: string;
}

export const NORWAY_GUIDES: GuideEntry[] = [
  // =========================================================================
  // 1. VERDIVURDERING VS. E-TAKST
  // =========================================================================
  {
    slug: "verdivurdering-og-e-takst",
    categoryLabel: "Verdisetting og salg",
    shortTitleNo: "Verdivurdering og E-takst",
    titleNo: "Verdivurdering vs. E-takst i Norge 2026",
    subtitleNo:
      "Alt du må vite om forskjellen på gratis verdivurdering, bankgodkjent E-takst, kostnader og konkrete grep som løfter verdivurderingen før boligsalg eller refinansiering.",
    seoTitleNo: "Verdivurdering vs. E-takst (2026) | VurderBoligen",
    seoDescNo:
      "Lær forskjellen på verdivurdering og E-takst i Norge i 2026. Se hva det koster, når banken krever E-takst og hvordan du øker boligverdien før salg.",
    seoKeywordsNo: [
      "verdivurdering bolig",
      "e-takst pris 2026",
      "forskjell verdivurdering og e-takst",
      "gratis verdivurdering eiendomsmegler",
      "hva er boligen min verdt",
    ],
    readingMinutes: 6,
    publishedAt: "2026-01-15",
    updatedAt: "2026-11-28",
    updatedLabelNo: "Oppdatert november 2026",
    authorName: "VurderBoligen Redaksjon",
    authorRole: "Norsk boligmarked, verdisetting og regelverk",
    summaryNo:
      "En verdivurdering er eiendomsmeglerens uforpliktende prisanslag før boligsalg og er som regel helt gratis. En E-takst er bransjestandarden bankene krever for refinansiering, skifte eller arveoppgjør, og koster typisk 2 000 til 5 000 kr hvis du ikke samtidig skal selge boligen. Begge krever fysisk befaring og bygger på sammenlignbare salg fra Eiendomsverdi og Kartverket.",
    keyFacts: [
      { label: "Verdivurdering før salg", value: "0 kr (uforpliktende)" },
      { label: "Bankgodkjent E-takst", value: "2 000 – 5 000 kr" },
      { label: "Gyldighet hos bank", value: "Normalt 6 måneder" },
      { label: "Krav til befaring", value: "Fysisk besøk + foto" },
    ],
    sections: [
      {
        id: "hva-er-forskjellen",
        heading: "Hva er forskjellen på verdivurdering og E-takst?",
        paragraphs: [
          "Mange boligeiere bruker begrepene verdivurdering og E-takst om hverandre, men i det norske boligmarkedet har de to ulike juridiske og praktiske funksjoner. En vanlig verdivurdering er en muntlig eller skriftlig vurdering fra en lokal eiendomsmegler av hva boligen din forventes å oppnå i dagens marked. Denne brukes primært når du planlegger å selge, sammenligner meglere eller vil vite egenkapitalen din.",
          "E-takst er derimot en standardisert, skriftlig verdivurdering utviklet av Eiendom Norge i samarbeid med Eiendomsverdi og norske banker. Siden 2016 har E-takst vært kravet fra bankene ved opptak av nytt boliglån, refinansiering til lavere rente eller sletting av kausjonist. Megleren registrerer nøkkeldata, sammenlignbare tinglyste salg fra Kartverket og minimum fire fotografier av boligen direkte i Eiendomsverdi-databasen.",
          "Ved et rent salg trenger du ikke betale separat for E-takst med mindre banken krever det til mellomfinansiering. Planlegger du derimot et familieoppgjør, utkjøp av samboer eller å reforhandle boliglånsrenten, er det E-takst som gjelder som dokumentasjon.",
        ],
        table: {
          caption: "Sammenligning av verdivurdering, E-takst og tilstandsrapport i 2026",
          headers: ["Egenskap", "Verdivurdering", "E-takst", "Tilstandsrapport"],
          rows: [
            ["Utføres av", "Eiendomsmegler", "Eiendomsmegler", "Bygningssakkyndig (takstmann)"],
            ["Typisk pris (2026)", "0 kr (gratis før salg)", "2 000 – 5 000 kr", "12 000 – 25 000 kr"],
            ["Godkjent av bank", "Som regel nei", "Ja (bransjestandard)", "Ikke prisfastsettelse alene"],
            ["Krever befaring", "Ja", "Ja, med bildekrav", "Ja, grundig teknisk sjekk"],
            ["Hovedformål", "Planlegge salg og prisantydning", "Refinansiering, skifte, arv", "Dokumentere teknisk stand (TG)"],
          ],
        },
      },
      {
        id: "hva-koster-e-takst",
        heading: "Hva koster verdivurdering og E-takst i 2026?",
        paragraphs: [
          "Skal du selge boligen din i løpet av de neste månedene, tilbyr nesten alle norske meglerkjeder gratis og uforpliktende verdivurdering på hjemmebesøk. For megleren er befaringen en mulighet til å vise sin lokalkunnskap og gi deg et konkret tilbud på salgsoppdraget.",
          "Bestiller du en formell E-takst uten planer om salg, tar meglerkontorene vanligvis mellom 2 000 og 5 000 kroner inkludert merverdiavgift. Prisen varierer med boligtype og geografi: en standard leilighet i Oslo eller Bergen ligger ofte rundt 2 500–3 500 kr, mens en stor enebolig med tomt, utleiedel eller spesiell beliggenhet ofte prises mellom 3 500 og 5 000 kr.",
          "Flere meglerkontorer trekker beløpet for E-takst fra meglerregningen dersom du likevel velger å selge gjennom dem innen 6 til 12 måneder. Etter Forbrukerrådets anbefalinger bør du alltid spørre om pris skriftlig før befaring, og be om at et eventuelt fradrag ved senere salg bekreftes på e-post.",
        ],
      },
      {
        id: "slik-regner-megleren",
        heading: "Slik beregner megleren verdien på boligen din",
        paragraphs: [
          "Grunnmuren i både verdivurdering og E-takst er dokumenterte salgstall fra nærområdet ditt. Megleren henter statistikk fra SSB (Boligprisindeksen), Eiendom Norge og tinglyste eiendomsoverdragelser hos Kartverket for å finne en representativ kvadratmeterpris på internt bruksareal (BRA-i).",
          "Tallene på gatenivå er likevel bare utgangspunktet. To like store boliger i samme bydel selges rutinemessig med 15 til 25 prosent prisforskjell. Under befaringen justerer megleren ut fra konkrete verdidrivere som automatiske nettmodeller ikke kan se fra satellittbilder eller offentlige registre.",
        ],
        bullets: [
          "Solforhold, utsikt, etasje og skjermet uteplass — spesielt viktig for terrasse, balkong og hage.",
          "Teknisk standard på våtrom, kjøkken, vinduer, tak og elektrisk anlegg samt alder på røropplegg.",
          "Planløsning, antall godkjente soverom og eventuell utleiedel med dokumentert leieinntekt.",
          "Energikarakter, oppvarmingsløsning, lademulighet for elbil og fellesgjeld i borettslag eller sameie.",
          "Utviklingspotensial på tomten, mulighet for tilbygg eller fradeling etter kommunens reguleringsplan.",
        ],
      },
      {
        id: "slik-forbereder-du-befaring",
        heading: "Slik forbereder du boligen før befaring for å få riktig verdivurdering",
        paragraphs: [
          "En E-takst skal gjenspeile reell markedsverdi, men dårlig dokumentasjon gjør at megleren må legge inn sikkerhetsmarginer som trekker verdivurderingen ned. Ved å stille forberedt sikrer du at alle verdidrivende forbedringer blir med i vurderingen.",
          "Samle fakturaer, samsvarserklæringer fra elektriker og våtromsdokumentasjon før megleren kommer. Etter kravene i avhendingslova legger både meglere og kjøpere langt større vekt på dokumentert fagmessig arbeid enn tidligere. Uten dokumentasjon kan et nyoppusset bad fra de siste fem årene likevel få redusert verdsettelse.",
        ],
        bullets: [
          "Rydd flater og slipp inn dagslys i alle rom — megleren tar bilder til E-taksten som sendes videre til banken.",
          "Ha klart siste kommunale avgiftsvarsel, felleskostnader, ferdigattest og eventuell dokumentasjon på utleiedel.",
          "Lag en kort oversikt med årstall over større påkostninger (tak, drenering, varmepumpe, bad, kjøkken, vinduer).",
          "Inviter alltid to til tre lokale meglere fra ulike kontorer hvis du vurderer salg — da ser du både prisspennet og hvem som faktisk kjenner kjøpergruppen i gaten din.",
        ],
      },
      {
        id: "nar-lonner-det-seg-a-hente-inn-flere",
        heading: "Når bør du bestille verdivurdering — og hvorfor sammenligne flere?",
        paragraphs: [
          "Det beste tidspunktet å hente inn verdivurdering er to til seks måneder før du planlegger å selge. Da får du ro til å vurdere om du skal selge før eller etter du kjøper nytt, beregne behovet for mellomfinansiering og ta stilling til om små kosmetiske grep lønner seg før fotografering.",
          "Vær obs på at den høyeste verdivurderingen ikke automatisk er den beste megleren. Enkelte meglere gir optimistiske anslag for å vinne oppdraget, såkalt lokkeprising, noe som kan føre til færre på visning og lengre salgstid. Be alltid megleren vise deg tre konkrete referansesalg i nærheten som begrunner prisantydningen.",
          "Ved å sammenligne to til tre uavhengige lokale meglere får du både et realistisk verdibilde og et langt bedre forhandlingskort på meglerprovisjon og markedspakke. Bruk kalkulatorene våre nedenfor for å sjekke veiledende kvadratmeterpris og estimert netto utbetalt før befaringen.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hva er forskjellen på en nettbasert boligkalkulator og en E-takst?",
        answer:
          "En nettbasert boligkalkulator estimerer verdi ut fra gjennomsnittlige kvadratmeterpriser i bydelen og historiske salg. En E-takst krever fysisk befaring av en eiendomsmegler som vurderer standard, solforhold, utsikt, planløsning og oppussingsbehov, og er det eneste dokumentet norske banker godtar ved refinansiering.",
      },
      {
        question: "Kan jeg få gratis E-takst i 2026?",
        answer:
          "Hvis du skal selge boligen gjennom megleren, inngår verdivurdering og ofte også E-takst i prosessen eller trekkes fra honoraret. Skal du kun bruke E-taksten til å reforhandle boliglånet i banken uten å selge, koster den normalt mellom 2 000 og 5 000 kr.",
      },
      {
        question: "Hvor lenge er en E-takst gyldig?",
        answer:
          "De fleste norske banker godtar en E-takst som er inntil 6 måneder gammel. Ved store svingninger i boligmarkedet eller etter omfattende oppussing kan banken be om en ny befaring.",
      },
      {
        question: "Kan jeg bruke E-takst til å klage på kommunal eiendomsskatt eller formuesverdi?",
        answer:
          "Ja. Skatteetaten godtar dokumentert markedsverdi i form av E-takst, verdivurdering fra eiendomsmegler eller verdiberegning fra takstmann dersom formuesverdien overstiger sikkerhetsventilen. Flere kommuner godtar også E-takst som grunnlag ved klage på kommunal eiendomsskatt.",
      },
    ],
    sources: [
      {
        name: "Eiendom Norge",
        detail: "Bransjestandard for E-takst og månedlig norsk boligprisstatistikk",
        url: "https://eiendomnorge.no/boligprisstatistikk/",
      },
      {
        name: "SSB (Boligprisindeksen)",
        detail: "Offisiell kvadratmeterpris- og boligprisstatistikk i Norge (tabell 14310)",
        url: "https://www.ssb.no/priser-og-prisindekser/boligpriser-og-boligprisindekser",
      },
      {
        name: "Kartverket",
        detail: "Tinglyste eiendomsoverdragelser og offentlig grunnbok",
        url: "https://www.kartverket.no/eiendom",
      },
      {
        name: "Forbrukerrådet",
        detail: "Råd om boligsalg, verdivurdering og valg av eiendomsmegler",
        url: "https://www.forbrukerradet.no/forside/bolig/selge-bolig/",
      },
    ],
    relatedToolSlugs: ["price-per-m2", "net-cash", "broker-fee"],
    relatedGuideSlugs: [
      "hva-koster-eiendomsmegler",
      "selge-bolig-uten-a-pusse-opp",
      "skille-ut-og-selge-tomt",
    ],
    ctaHeadlineNo: "Få gratis og uforpliktende verdivurdering fra lokal megler",
    ctaBodyNo:
      "Sammenlign prisantydning, salgsplan og betingelser fra lokale eiendomsmeglere som kjenner salgene i ditt nabolag.",
    ctaButtonNo: "Bestill gratis verdivurdering",
  },

  // =========================================================================
  // 2. HVA KOSTER EIENDOMSMEGLER
  // =========================================================================
  {
    slug: "hva-koster-eiendomsmegler",
    categoryLabel: "Megler og salgsomkostninger",
    shortTitleNo: "Hva koster eiendomsmegler?",
    titleNo: "Hva koster eiendomsmegler i 2026? Provisjon, pakker og prutetips",
    subtitleNo:
      "Komplett prisoversikt over meglerprovisjon, fastpris, markedspakker, tilstandsrapport og 7 konkrete prutetips som kan spare deg 10 000 til 25 000 kroner ved boligsalg.",
    seoTitleNo: "Hva koster eiendomsmegler i 2026? | VurderBoligen",
    seoDescNo:
      "Se hva eiendomsmegler koster i Norge i 2026: provisjon (1–3,6 %), fastpris, markedspakker og 7 konkrete prutetips som kan spare deg 10 000–25 000 kr.",
    seoKeywordsNo: [
      "hva koster eiendomsmegler",
      "meglerprovisjon 2026",
      "meglerkostnader ved boligsalg",
      "prute på eiendomsmegler",
      "fastpris eiendomsmegler",
    ],
    readingMinutes: 7,
    publishedAt: "2026-01-18",
    updatedAt: "2026-11-28",
    updatedLabelNo: "Oppdatert november 2026",
    authorName: "VurderBoligen Redaksjon",
    authorRole: "Norsk boligmarked, verdisetting og regelverk",
    summaryNo:
      "I 2026 koster et fullverdig boligsalg med eiendomsmegler i Norge typisk mellom 95 000 og 185 000 kroner totalt. Meglerprovisjonen ligger normalt på 1,0 til 3,6 prosent av salgssummen (ofte med minsteprovisjon på 40 000–55 000 kr), i tillegg kommer tilrettelegging, markedspakke, oppgjør, tilstandsrapport og eventuell boligselgerforsikring. Å sammenligne tre tilbud gir ofte 10 000–25 000 kr i besparelse.",
    keyFacts: [
      { label: "Vanlig provisjon (2026)", value: "1,0 % – 3,6 %" },
      { label: "Minsteprovisjon", value: "40 000 – 55 000 kr" },
      { label: "Markedspakke og foto", value: "15 000 – 32 000 kr" },
      { label: "Total salgskostnad (5 mill.)", value: "ca. 115 000 – 160 000 kr" },
    ],
    sections: [
      {
        id: "alle-kostnadsposter",
        heading: "Hvilke kostnadsposter inngår i en meglerregning?",
        paragraphs: [
          "Når boligselgere spør hva en eiendomsmegler koster, ser mange bare på provisjonssatsen. I praksis består sluttoppgjøret av seks til åtte ulike poster. En megler med 1,25 prosent provisjon kan faktisk bli dyrere enn en megler med 1,5 prosent dersom tilretteleggingsgebyr, markedspakke og visningshonorar er priset høyt.",
          "Etter Eiendomsmeglingsloven (Lovdata) og Forbrukerrådets veiledning plikter megleren å gi deg et skriftlig og spesifisert pristilbud som viser totalbeløpet basert på antatt salgssum. Be alltid om å få totalprisen inkludert merverdiavgift og alle utlegg samlet på nederste linje, slik at du sammenligner epler med epler.",
        ],
        table: {
          caption: "Typiske megler- og salgskostnader i Norge 2026 (eksempel: bolig til 5 500 000 kr)",
          headers: ["Kostnadspost", "Typisk nivå i 2026", "Eksempel (5,5 mill. kr)"],
          rows: [
            ["Meglerprovisjon (1,0 % – 2,25 %)", "1,0 % – 3,6 % (min. 40–55 000 kr)", "68 750 kr (1,25 %)"],
            ["Tilretteleggingsgebyr", "12 000 – 19 000 kr", "15 900 kr"],
            ["Markedspakke (FINN, foto, stylingråd)", "15 000 – 32 000 kr", "21 500 kr"],
            ["Oppgjørshonorar", "5 900 – 9 900 kr", "6 900 kr"],
            ["Visningshonorar (per visning)", "0 – 3 900 kr", "3 000 kr (inkludert / 1 stk)"],
            ["Tilstandsrapport (takstmann)", "12 000 – 24 000 kr", "16 500 kr"],
            ["Offentlige opplysninger og tinglysing", "3 500 – 7 500 kr", "4 500 kr"],
            ["Boligselgerforsikring (valgfri)", "ca. 0,35 % – 0,65 % av salgssum", "24 000 kr (valgfritt)"],
          ],
        },
      },
      {
        id: "provisjon-vs-fastpris-vs-timepris",
        heading: "Provisjon, fastpris eller timepris: Hva lønner seg for deg?",
        paragraphs: [
          "I Norge kan du avtale tre ulike prismodeller med eiendomsmegleren: prosentprovisjon, fastpris eller timepris. Provisjon er fortsatt den vanligste modellen fordi mange selgere ønsker at megleren har direkte økonomisk motivasjon til å presse budrunden oppover.",
          "Selger du en kostbar bolig over 7 til 8 millioner kroner i et lettsolgt område, kan prosentprovisjon bli svært dyrt. En provisjon på 1,5 prosent på en enebolig til 10 millioner kroner utgjør 150 000 kroner i provisjon alene, selv om arbeidsmengden ofte er omtrent den samme som for en bolig til 5 millioner. I dette sjiktet bør du presse provisjonen ned mot 0,9–1,1 prosent, eller avtale en fastpris.",
          "Timepris (ofte 2 500–3 500 kr per time) brukes sjeldnere, men kan lønne seg dersom du har en svært lettsolgt leilighet i sentrum og ber om et skriftlig pristak på antall timer. Husk at ved timepris bærer du selv risikoen hvis boligen tar lengre tid å selge, så fastpris eller lav provisjon med salgsgaranti gir som regel bedre trygghet.",
        ],
      },
      {
        id: "syv-prutetips",
        heading: "7 konkrete prutetips som kan spare deg 10 000 til 25 000 kroner",
        paragraphs: [
          "Meglerbransjen i Norge har sterk konkurranse, og veilende prislister er nesten alltid et utgangspunkt for forhandling. Det viktigste verktøyet ditt er å innhente skriftlige tilbud fra tre ulike kontorer — meglere vet at de konkurrerer og kutter ofte både provisjon og tilleggsgebyrer når de vet du sammenligner.",
        ],
        bullets: [
          "1. Forhandle på totalsummen, ikke bare prosentsatsen: Be om skriftlig totalpris inkludert alle gebyrer, foto, FINN-annonse og to visninger.",
          "2. Kutt eller fjern tilretteleggingsgebyret: Mange kontorer legger på 15 000–18 000 kr i tilrettelegging; her er det ofte rom for 3 000–6 000 kr i rabatt.",
          "3. Inkluder visninger i fastbeløpet: Krev at minst to fellesvisninger og privatvisninger inngår uten ekstra gebyr per oppmøte.",
          "4. Avtal progressiv provisjon (trappemodell): Tilby for eksempel 1,0 % opp til prisantydning og 3–5 % kun på beløpet som oppnås over prisantydning.",
          "5. Vurder innholdet i markedspakken: Betal for profesjonell fotograf, plantegning og FINN-annonse, men dropp dyre printannonser som sjelden gir ekstra budgivere.",
          "6. Krev salgsgaranti (ingen salg, ingen regning): Sørg for skriftlig avtale om at meglerhonorar kun betales ved gjennomført salg, og sjekk hva som skjer med utlegg til foto/annonsering.",
          "7. Sjekk medlemsfordeler: Fagforeninger (LO, Akademikerne, Tekna), boligbyggelag (OBOS, USBL) og enkelte banker har ferdigforhandlede rabatter som gir et sterkt gulv i forhandlingene.",
        ],
      },
      {
        id: "selge-selv-eller-megler",
        heading: "Selge selv eller bruke eiendomsmegler?",
        paragraphs: [
          "Selge-selv-tjenester som Propr koster gjerne rundt 12 000 til 25 000 kroner inkludert annonsering og digitalt oppgjør, pluss tilstandsrapport. Det betyr at du kan spare 70 000 til 120 000 kroner i direkte meglerhonorar.",
          "Likevel er det ikke alltid billigst å selge selv på bunnlinjen. På en bolig til 6 millioner kroner trenger en dyktig megler bare å hente inn 2 prosent mer i budrunden (120 000 kr) for at hele meglerkostnaden er dekket inn. Selge selv fungerer best for standardiserte leiligheter i borettslag med høy etterspørsel, der prisnivået er helt gjennomsiktig og du selv er komfortabel med visninger og budhåndtering.",
          "For eneboliger, tomannsboliger, dødsbo, boliger med tekniske anmerkninger (TG2/TG3) eller eiendommer med utviklingspotensial vil en erfaren lokal megler ofte løfte sluttprisen betydelig gjennom målrettet markedsføring, aktiv oppfølging av interessenter og profesjonell budrundeledelse.",
        ],
      },
      {
        id: "hvem-betaler-dokumentavgift-og-oppgjor",
        heading: "Hvem betaler dokumentavgift, tinglysing og boligselgerforsikring?",
        paragraphs: [
          "En vanlig misforståelse blant førstegangsselgere er at selger må betale dokumentavgift. I Norge betales dokumentavgiften på 2,5 prosent av kjøpesummen alltid av kjøper ved kjøp av selveierbolig — aldri av selger. Ved salg av borettslagsleilighet er dokumentavgiften 0 kroner for begge parter.",
          "Som selger betaler du derimot for innhenting av kommunale opplysninger (typisk 3 000–6 000 kr), eventuelt eierskiftegebyr til forretningsfører ved borettslag/sameie og tinglysing av sikringsobligasjon (545 kr hos Kartverket i 2026). Sletting av dine gamle pantelån hos Kartverket koster 0 kroner.",
          "Boligselgerforsikring (tidligere eierskifteforsikring) er valgfri og koster som regel 0,35 til 0,65 prosent av salgssummen, avhengig av boligtype og forsikringsselskap. Etter innstrammingen i avhendingslova fra 2022 har kjøpers egenandel vært 10 000 kroner, og mange selgere velger forsikring for å unngå personlig tvist og reklamasjonsansvar i fem år etter overtakelse.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hva er normal meglerprovisjon i Norge i 2026?",
        answer:
          "Normal provisjon ligger mellom 1,0 % og 2,25 % i de største byene, og opptil 3,0–3,6 % på mindre eller rimeligere boliger i distriktene. De fleste meglere har en minsteprovisjon på 40 000 til 55 000 kroner.",
      },
      {
        question: "Når må jeg betale eiendomsmegleren?",
        answer:
          "Du legger som regel ikke ut for meglerhonorar på forhånd. Hele meglerregningen trekkes automatisk fra kjøpesummen under oppgjøret når boligen er solgt og overtatt av kjøper. Enkelte utlegg som tilstandsrapport kan likevel bli fakturert direkte fra takstmannen.",
      },
      {
        question: "Er meglerkostnader fradragsberettiget på skatten?",
        answer:
          "Dersom salget er skattefritt (du har eid og bodd i boligen minst 12 av de siste 24 månedene), får du ikke skattefradrag for meglerkostnadene. Er salget derimot skattepliktig — for eksempel sekundærbolig eller utleiebolig — kan du trekke fra alle utgifter til megler, foto og tilstandsrapport (takstmann) i gevinstberegningen (22 % skatteverdi).",
      },
      {
        question: "Hvor mange meglere bør jeg innhente tilbud fra?",
        answer:
          "Forbrukerrådet anbefaler å hente inn skriftlige tilbud fra minst tre lokale eiendomsmeglere. Da får du sammenlignet både totalpris, foreslått prisantydning, salgsstrategi og personlig kjemi før du signerer oppdragsavtale.",
      },
    ],
    sources: [
      {
        name: "Forbrukerrådet",
        detail: "Veiledning om boligsalg, meglervalg og sammenligning av pristilbud",
        url: "https://www.forbrukerradet.no/forside/bolig/selge-bolig/",
      },
      {
        name: "Lovdata (Eiendomsmeglingsloven)",
        detail: "Regler om oppdragsavtale, vederlag og skriftlig pristilbud fra megler",
        url: "https://lovdata.no/dokument/NL/lov/2007-06-29-73",
      },
      {
        name: "Kartverket",
        detail: "Offisielle tinglysingsgebyrer (545 kr) og sletting av pant (0 kr) i 2026",
        url: "https://www.kartverket.no/eiendom/tinglysing/tinglysingsgebyr",
      },
      {
        name: "Skatteetaten",
        detail: "Regler for fradrag av salgsomkostninger ved skattepliktig boligsalg",
        url: "https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/bolig-og-eiendeler/bolig-eiendom-tomt/salg/",
      },
    ],
    relatedToolSlugs: ["broker-fee", "net-cash", "bridge-loan"],
    relatedGuideSlugs: [
      "verdivurdering-og-e-takst",
      "selge-bolig-uten-a-pusse-opp",
      "skatt-ved-salg-av-bolig",
    ],
    ctaHeadlineNo: "Sammenlign lokale meglere og få konkurransedyktig tilbud",
    ctaBodyNo:
      "Få gratis verdivurdering og skriftlig pristilbud fra erfarne lokale eiendomsmeglere — helt uforpliktende.",
    ctaButtonNo: "Få tilbud fra lokale meglere",
  },

  // =========================================================================
  // 3. SELGE ARVET BOLIG OG DØDSBO
  // =========================================================================
  {
    slug: "selge-arvet-bolig-og-dodsbo",
    categoryLabel: "Arv, skifte og familieoppgjør",
    shortTitleNo: "Selge arvet bolig og dødsbo",
    titleNo: "Selge arvet bolig og dødsbo: Skatt, skifte og deling",
    subtitleNo:
      "Steg-for-steg-guide for søsken og arvinger i Norge 2026: privat skifte, tinglysing, skattefri oppregulering av inngangsverdi, salg i dødsboets navn og rettferdig fordeling.",
    seoTitleNo: "Selge arvet bolig og dødsbo (2026) | VurderBoligen",
    seoDescNo:
      "Komplett guide til salg av arvet bolig og dødsbo i Norge 2026: privat skifte, skattefri oppregulering (§ 9-7), tinglysing og rettferdig deling.",
    seoKeywordsNo: [
      "selge arvet bolig",
      "selge dødsbo",
      "skatt ved salg av arvet bolig",
      "privat skifte bolig",
      "fordeling arvet bolig søsken",
    ],
    readingMinutes: 7,
    publishedAt: "2026-01-20",
    updatedAt: "2026-11-28",
    updatedLabelNo: "Oppdatert november 2026",
    authorName: "VurderBoligen Redaksjon",
    authorRole: "Norsk boligmarked, verdisetting og regelverk",
    summaryNo:
      "I Norge er det 0 kr i arveavgift, og privat skifte hos tingretten er gebyrfritt (kun 545 kr i tinglysingsgebyr for hjemmelserklæring hos Kartverket). Dersom avdøde oppfylte kravet til bo- og eiertid (12 av siste 24 måneder), oppreguleres arvingenes inngangsverdi til markedsverdien på dødsfallstidspunktet etter Skatteloven § 9-7. Selger dere raskt i dødsboets navn, slipper dere dokumentavgift og normalt også gevinstskatt.",
    keyFacts: [
      { label: "Arveavgift i Norge", value: "0 kr (avskaffet 2014)" },
      { label: "Rettsgebyr privat skifte", value: "0 kr" },
      { label: "Tinglysing hjemmelserklæring", value: "545 kr (Kartverket 2026)" },
      { label: "Skatt ved raskt arvesalg", value: "Som regel 0 kr (§ 9-7)" },
    ],
    sections: [
      {
        id: "steg-for-steg-dodsbo",
        heading: "Steg-for-steg: Slik selger dere en arvet bolig i Norge",
        paragraphs: [
          "Når foreldre eller nære pårørende går bort, må arvingene håndtere både praktiske og juridiske steg i riktig rekkefølge før boligen kan legges ut for salg. Det viktigste prinsippet er at dere ikke trenger å overføre eiendommen til dere selv før dere selger — i de fleste tilfeller er det enklere og billigere å selge direkte fra dødsboet.",
          "Så snart tingretten har utstedt skifteattest for privat skifte, har arvingene (eller én arving med fullmakt fra de øvrige) rett til å bestille verdivurdering, inngå megleravtale, signere kjøpekontrakt og tinglyse skjøte direkte til ny kjøper.",
        ],
        bullets: [
          "1. Avklar skifteform hos tingretten: Ved privat skifte (0 kr i gebyr) overtar minst én arving ansvaret for avdødes gjeld og mottar skifteattest (normalt innen 1–3 uker).",
          "2. Innhent nøytral verdivurdering (E-takst): Dokumenter markedsverdien på dødsfallstidspunktet — dette er avgjørende som skattemessig inngangsverdi og hvis én arving vil overta boligen.",
          "3. Gi fullmakt hvis dere er flere søsken: Én person kan få skriftlig fullmakt til å følge opp megler, tømming, takstmann og budrunde, mens alle godkjenner budet.",
          "4. Send hjemmelserklæring ved arv sammen med skjøtet: Eiendomsmeglerens oppgjørsavdeling sender dette samlet til Kartverket ved overtakelse (545 kr i tinglysingsgebyr).",
          "5. Gjør opp gjeld og fordel netto arvebeløp: Oppgjørsavdelingen innfrir avdødes lån og overfører nettobeløpet til dødsboets konto for endelig fordeling mellom arvingene.",
        ],
      },
      {
        id: "skatteregler-arvet-bolig",
        heading: "Skatteregler ved salg av arvet bolig (Skatteloven § 9-7)",
        paragraphs: [
          "Selv om arveavgiften i Norge er 0 kroner, kan salg av arvet bolig utløse 22 prosent gevinstskatt hvis dere ikke kjenner reglene i Skatteloven § 9-7. Hovedregelen er kontinuitetsprinsippet: arvingene overtar avdødes historiske kjøpesum (inngangsverdi). Men det finnes et svært viktig unntak som beskytter de fleste vanlige arvesalg.",
          "Dersom avdøde selv kunne ha solgt boligen skattefritt på dødsfallstidspunktet — altså eid den i over 12 måneder og bodd der i minst 12 av de siste 24 månedene (eller hatt godkjent brukshindring som sykehjemsopphold) — settes arvingenes inngangsverdi automatisk opp til antatt markedsverdi ved dødsfallet.",
          "Dette betyr at hvis boligen var verdt 5 500 000 kroner på dødsfallstidspunktet og selges kort tid etter for 5 500 000 kroner (eller lavere etter salgsomkostninger), blir skattepliktig gevinst 0 kroner. Venter arvingene derimot i to år og boligen stiger til 6 200 000 kroner uten at noen av arvingene selv bor der, beskattes verdistigningen på 700 000 kroner (minus salgsomkostninger) med 22 prosent.",
          "Unntaket gjelder også dersom avdøde bodde på sykehjem eller omsorgsbolig før bortgangen. Etter Skatteetatens praksis regnes helsebegrunnet flytting til institusjon som godkjent brukshindring, slik at avdøde fortsatt opptjente botid frem til dødsfallet.",
        ],
        table: {
          caption: "Skatteutfall ved salg av arvet bolig i Norge (2026)",
          headers: ["Situasjon ved dødsfallet", "Skattemessig inngangsverdi", "Konsekvens ved raskt salg"],
          rows: [
            ["Avdøde bodde i boligen (12/24 mnd)", "Markedsverdi ved dødsfallet (E-takst)", "Normalt 0 kr i gevinstskatt"],
            ["Avdøde bodde på sykehjem (brukshindring)", "Markedsverdi ved dødsfallet (E-takst)", "Normalt 0 kr i gevinstskatt"],
            ["Arvet sekundærbolig / utleiebolig", "Avdødes opprinnelige kjøpesum (kontinuitet)", "22 % skatt på gevinst fra avdødes kjøp"],
            ["Arvet hytte brukt 5 av siste 8 år", "Markedsverdi ved dødsfallet (E-takst)", "Normalt 0 kr i gevinstskatt"],
          ],
        },
      },
      {
        id: "skal-ett-sosken-overta",
        heading: "Hva hvis ett søsken vil overta foreldrehjemmet alene?",
        paragraphs: [
          "Det er vanlig at én av arvingene ønsker å kjøpe ut søsknene og overta familieboligen. For å unngå konflikt bør dere innhente én eller to uavhengige E-takster fra lokale meglere og skriftlig bli enige om at gjennomsnittet danner grunnlaget for utkjøpssummen.",
          "Når én arving overtar boligen, gjelder viktige regler for dokumentavgift etter Dokumentavgiftsloven. Den overtakende arvingen slipper 2,5 prosent dokumentavgift på sin egen lovbestemte ideelle arveandel, men må betale 2,5 prosent dokumentavgift på den delen som kjøpes ut fra medarvingene. Er dere tre søsken med lik andel på en bolig til 6 000 000 kroner, er din egen tredjedel (2 000 000 kr) avgiftsfri, mens du betaler 2,5 prosent av de resterende 4 000 000 kronene (100 000 kr). For borettslagsleilighet er dokumentavgiften 0 kroner.",
          "Husk også å ta stilling til om sparte meglerkostnader skal deles mellom arvingene eller ikke. Mange familier avtaler et fradrag på halvparten av estimert meglerkostnad for å gjøre overtakelsen rettferdig for begge parter.",
        ],
      },
      {
        id: "tomming-rydding-og-tilstandsrapport",
        heading: "Tømming, vask og tilstandsrapport for dødsbo",
        paragraphs: [
          "Eldre foreldrehjem har ofte betydelig vedlikeholdsetterslep og tilstandsgrad TG2 eller TG3 på bad, tak, drenering eller elektrisk anlegg. Det betyr likevel nesten aldri at arvingene bør pusse opp før salg — kostnaden og tidsbruken overstiger som regel budøkningen.",
          "Det som derimot gir svært høy avkastning for et dødsbo, er rydding, tømming av tunge møbler, utvask og eventuelt enkel delstyling før fotografering. En ryddig og lys bolig lar kjøpere se romstørrelser og potensial, og tiltrekker både familier og oppussingsinteresserte budgivere.",
          "Merk at etter ny avhendingslov kan heller ikke dødsbo fraskrive seg ansvar med et generelt «som den er»-forbehold mot forbrukerkjøpere. Derfor bør boet alltid bestille en godkjent tilstandsrapport fra bygningssakkyndig og vurdere boligselgerforsikring før salget, slik at arvingene slipper etterfølgende reklamasjonskrav etter at arven er fordelt.",
        ],
      },
      {
        id: "slik-unngar-dere-konflikt",
        heading: "Slik unngår søsken konflikt under salgsprosessen",
        paragraphs: [
          "Salg av barndomshjemmet er både følelsesmessig krevende og økonomisk betydelig. De fleste uenigheter mellom søsken oppstår på grunn av uklar kommunikasjon om prisforventning, arbeidsfordeling ved rydding eller ulike ønsker om tempo.",
          "Avtal spillereglene skriftlig før dere setter i gang: bli enige om minstepris, hvem som har fullmakt til å bestille tjenester på boets regning, og hvordan arbeidet med tømming løses (enten felles dugnad eller innleid ryddebyrå betalt av dødsboet). En ekstern, nøytral eiendomsmegler fungerer ofte som en verdifull buffer som sikrer lik informasjon til alle arvinger samtidig.",
        ],
      },
    ],
    faqs: [
      {
        question: "Må vi overføre skjøtet til arvingene før vi selger boligen?",
        answer:
          "Nei. Det anbefales å selge direkte fra dødsboet. Da sender megleren hjemmelserklæring ved arv (545 kr i gebyr) og nytt skjøte til kjøperen i én samlet tinglysing, slik at arvingene unngår unødvendige gebyrer og dokumentavgift.",
      },
      {
        question: "Får vi tapsfradrag hvis boligen selges under E-taksten fra dødsfallet?",
        answer:
          "Ja, i mange tilfeller. Dersom inngangsverdien ble satt til markedsverdi (E-takst) på dødsfallstidspunktet etter Skatteloven § 9-7 og dere selger boligen lavere — eller får et skattemessig nettotap etter fradrag for meglerkostnader — kan tapet gi 22 % skattefradrag hos arvingene. Avklar nøyaktig beregning i skattemeldingen med Skatteetaten.",
      },
      {
        question: "Hvor raskt bør et dødsbo selge boligen?",
        answer:
          "Det finnes ingen lovpålagt salgsfrist, men jo raskere boligen selges etter dødsfallet, desto mindre er risikoen for skattepliktig verdistigning etter dødsfallstidspunktet, løpende felleskostnader, kommunale avgifter og forsikringsutgifter.",
      },
      {
        question: "Hva hvis ett av søsknene nekter å selge arvet bolig?",
        answer:
          "Hvis dere eier boligen i sameie etter skifte og ikke blir enige, gir Sameigelova § 15 hver sameier rett til å kreve sameiet oppløst gjennom tvangssalg etter varsel — selv om de øvrige har forkjøpsrett. Før det går så langt bør dere be om et felles møte med megler eller advokat for å finne en frivillig utkjøpsløsning.",
      },
    ],
    sources: [
      {
        name: "Skatteetaten (Salg av arvet bolig)",
        detail: "Regler om 0 kr arveavgift, kontinuitet og oppregulering etter Skatteloven § 9-7",
        url: "https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/bolig-og-eiendeler/bolig-eiendom-tomt/salg/salg-av-arvet-bolig/",
      },
      {
        name: "Kartverket (Arv og skifte)",
        detail: "Hjemmelserklæring ved arv, tinglysingsgebyr (545 kr) og dokumentavgiftsfritak",
        url: "https://www.kartverket.no/eiendom/overfore-eiendom/arv-og-skifte",
      },
      {
        name: "Lovdata (Arveloven)",
        detail: "Lov om arv og dødsboskifte — privat skifte, skifteattest og fordeling",
        url: "https://lovdata.no/dokument/NL/lov/2019-06-14-21",
      },
      {
        name: "Lovdata (Avhendingslova)",
        detail: "Dokumentasjonskrav og selgers opplysningsplikt også ved salg av dødsbo",
        url: "https://lovdata.no/dokument/NL/lov/1992-07-03-93",
      },
    ],
    relatedToolSlugs: ["inherited-property", "capital-gains-tax", "sell-as-is"],
    relatedGuideSlugs: [
      "skatt-ved-salg-av-bolig",
      "selge-bolig-uten-a-pusse-opp",
      "verdivurdering-og-e-takst",
    ],
    ctaHeadlineNo: "Trenger familien en nøytral verdivurdering av arvet bolig?",
    ctaBodyNo:
      "Få en ryddig, skriftlig verdivurdering fra en lokal megler med erfaring fra dødsbo og arveoppgjør — helt uforpliktende.",
    ctaButtonNo: "Bestill nøytral verdivurdering",
  },

  // =========================================================================
  // 4. SKATT VED SALG AV BOLIG
  // =========================================================================
  {
    slug: "skatt-ved-salg-av-bolig",
    categoryLabel: "Skatt og regelverk",
    shortTitleNo: "Skatt ved salg av bolig",
    titleNo: "Skatt ved salg av bolig: Botid, eiertid og 22 % gevinstskatt",
    subtitleNo:
      "Slik oppfyller du kravene til skattefritt boligsalg i Norge 2026: 12-av-24-månedersregelen, realisasjonsdato, brukshindring, utleiedel, hytte og fradrag som kutter skatten.",
    seoTitleNo: "Skatt ved salg av bolig (2026) | VurderBoligen",
    seoDescNo:
      "Unngå 22 % gevinstskatt ved boligsalg i 2026. Sjekk reglene for botid (12 av 24 mnd), eiertid, brukshindring, hytte og hvilke fradrag du får.",
    seoKeywordsNo: [
      "skatt ved salg av bolig",
      "gevinstskatt bolig 2026",
      "bo og eiertid boligsalg",
      "skattefritt salg av bolig",
      "skatt salg sekundærbolig",
    ],
    readingMinutes: 7,
    publishedAt: "2026-01-22",
    updatedAt: "2026-11-28",
    updatedLabelNo: "Oppdatert november 2026",
    authorName: "VurderBoligen Redaksjon",
    authorRole: "Norsk boligmarked, verdisetting og regelverk",
    summaryNo:
      "Salg av egen bolig i Norge er 100 % skattefritt dersom du har eid den i over 12 måneder og bodd der i minst 12 av de siste 24 månedene før aksept av bud (Skatteloven § 9-3). Oppfylles ikke kravene — eller selger du sekundærbolig eller ubebygd tomt — betaler du 22 % skatt på netto gevinst etter fradrag for omkostninger og påkostninger.",
    keyFacts: [
      { label: "Krav eiertid bolig", value: "Over 12 måneder" },
      { label: "Krav botid bolig", value: "12 av siste 24 mnd." },
      { label: "Skattesats gevinst (2026)", value: "22 % alminnelig inntekt" },
      { label: "Krav hytte / fritidsbolig", value: "Eie og bruk 5 av siste 8 år" },
    ],
    sections: [
      {
        id: "krav-til-skattefritt-salg",
        heading: "Kravene til skattefritt boligsalg: Eiertid og botid forklart",
        paragraphs: [
          "Etter Skatteloven § 9-3 (2) må to kumulative vilkår være oppfylt for at gevinst ved salg av bolig skal være skattefri. For det første må du ha eid boligen i mer enn 12 måneder fra den ble ervervet til den realiseres. For det andre må du ha brukt boligen som din egen faste bolig i minst 12 av de siste 24 månedene før realisasjonen.",
          "Det er helt avgjørende hvilken dato Skatteetaten teller fra og til. Realisasjonstidspunktet er datoen du aksepterer kjøpers bud — ikke dagen kjøper flytter inn eller overtar nøklene. Mange boligselgere har gått på en kostbar skattesmell ved å leie ut boligen i 12 måneder og akseptere et bud noen få dager for sent.",
          "Eiertiden regnes fra du selv overtok boligen (eller overtok nøkler og risiko), mens botiden regnes fra faktisk innflytting. Du trenger ikke ha bodd i boligen sammenhengende de siste 12 månedene — du kan for eksempel ha bodd der i 12 måneder først og deretter leid den ut i inntil 11 måneder og 29 dager før du aksepterer bud.",
        ],
        table: {
          caption: "Oversikt over skattefritak og 22 % gevinstskatt i 2026 (Skatteloven § 9-3)",
          headers: ["Eiendomstype", "Krav for skattefritak", "Skatt hvis krav ikke oppfylles"],
          rows: [
            ["Primærbolig (hel bolig)", "Eie > 12 mnd og bo 12 av siste 24 mnd", "22 % av netto gevinst (22 % tapsfradrag)"],
            ["Sekundærbolig / utleiebolig", "Ingen fritak uten egen botid", "22 % av netto gevinst"],
            ["Fritidsbolig / hytte", "Eie og egen bruk i minst 5 av siste 8 år", "22 % av netto gevinst"],
            ["Ubebygd / fradelt tomt", "Alltid skattepliktig ved gevinst", "22 % av netto gevinst"],
            ["Bolig med utleiedel > 50 % av utleieverdi", "Kun egen del er skattefri", "22 % på forholdsmessig utleid andel"],
          ],
        },
      },
      {
        id: "brukshindring-og-spesialregler",
        heading: "Brukshindring og utleiedel: Unntakene du må kjenne",
        paragraphs: [
          "Har du måttet flytte ut av boligen på grunn av arbeid, utdanning eller egen eller nærståendes helse, kan du likevel opptjene botid gjennom reglene om brukshindring. Vilkåret er at du ikke kjente til brukshindringen da du kjøpte boligen, og at årsaken er reell og dokumenterbar.",
          "Merk en viktig begrensning ved utleie under brukshindring: Skatteetaten godkjenner opptjening av botid selv om boligen leies ut i perioden, så lenge du ikke kjøper og flytter inn i en ny egen bolig et annet sted — med unntak av pendlerbolig eller helt midlertidige forhold. Sjekk alltid din konkrete situasjon med Skatteetaten før du aksepterer bud.",
          "Eier du en enebolig med utleiedel eller hybel, er hele salget skattefritt dersom du selv har brukt minst halvparten av boligen, målt etter utleieverdi. Leier du derimot ut mer enn 50 prosent av boligens utleieverdi — for eksempel hele hovedetasjen mens du bor i sokkelleiligheten — blir den utleide andelen av gevinsten skattepliktig med 22 prosent.",
        ],
      },
      {
        id: "slik-beregner-du-gevinstskatt",
        heading: "Slik beregner du 22 % gevinstskatt — og fradragene som reduserer regningen",
        paragraphs: [
          "Dersom salget er skattepliktig, beskattes du ikke av hele salgssummen, men kun av den skattemessige nettogevinsten. Formelen er: Utgangsverdi (salgssum minus salgsomkostninger) minus inngangsverdi (kjøpesum pluss kjøpsomkostninger og dokumenterte påkostninger).",
          "En svært vanlig feil er å glemme dokumenterte påkostninger eller å blande sammen påkostning og vedlikehold. Påkostninger er tiltak som bringer boligen til en høyere standard enn den noen gang tidligere har hatt, som tilbygg, ny terrasse, varmepumpe der det ikke var før, eller standardheving ved totalrenovering. Ordinært vedlikehold (maling, sliping av gulv, utskifting av utslitte hvitevarer til tilsvarende standard) gir derimot ikke fradrag i inngangsverdien på egen bolig.",
        ],
        bullets: [
          "Opprinnelig kjøpesum og betalt dokumentavgift (2,5 %) pluss tinglysingsgebyr fra den gang du kjøpte.",
          "Dokumenterte påkostninger (kvitteringer/fakturaer fra håndverkere og byggevarehus for standardheving og tilbygg).",
          "Alle salgsomkostninger: meglerprovisjon, tilrettelegging, annonsering, fotograf, tilstandsrapport, oppgjør og boligselgerforsikring.",
          "Eventuelle tinglyste omkostninger ved fradeling eller regulering dersom du selger tomt.",
        ],
      },
      {
        id: "tapsfradrag-ved-salg",
        heading: "Hva hvis du selger med tap? Reglene om 22 % tapsfradrag",
        paragraphs: [
          "Reglene i Skatteloven § 9-4 er symmetriske: dersom en eventuell gevinst ville vært skattepliktig, får du tilsvarende 22 prosent skattefradrag dersom du selger boligen med skattemessig tap. Dette gjelder for eksempel ved salg av sekundærbolig eller dersom du selger primærboligen etter mindre enn 12 måneders botid.",
          "Husk at salgs- og kjøpsomkostninger inngår i regnestykket. Hvis du kjøpte en leilighet for 4 200 000 kroner med 105 000 kroner i dokumentavgift og selger den etter ti måneder for 4 250 000 kroner med 120 000 kroner i meglerkostnader, har du et skattemessig tap på 175 000 kroner. Det gir deg 38 500 kroner direkte tilbake i redusert inntektsskatt.",
        ],
      },
      {
        id: "hytte-og-fritidsbolig",
        heading: "Skatt ved salg av hytte og fritidsbolig i 2026",
        paragraphs: [
          "For fritidsboliger og hytter er tidskravet vesentlig strengere enn for helårsbolig. Du må ha eid hytta i mer enn 5 år og brukt den som egen fritidsbolig i minst 5 av de siste 8 årene før aksept av bud for å selge skattefritt.",
          "Vanlig utleie i enkelte uker i året ødelegger ikke skattefritaket så lenge hytta fortsatt fremstår som din egen fritidsbolig og brukes jevnlig av familien. Hvis hytta derimot har vært leid ut som ren utleiehytte uten egen bruk, regnes den som skattepliktig ved salg. Sjekk utslaget i vår gratis gevinstskattkalkulator før du bestemmer salgstidspunktet.",
        ],
      },
    ],
    faqs: [
      {
        question: "Når teller 12-månedersfristen fra og til ved boligsalg?",
        answer:
          "Eiertiden teller fra du overtok boligen til budet fra ny kjøper aksepteres (realisasjonstidspunktet). Botiden teller faktisk bruk i 12 av de siste 24 månedene regnet bakover fra akseptdatoen — ikke overtakelsesdatoen.",
      },
      {
        question: "Må jeg melde fra i folkeregisteret for å få godkjent botid?",
        answer:
          "Det er faktisk bruk som bolig som avgjør etter Skatteloven, men folkeregistrert adresse er Skatteetatens viktigste bevis. Sørg alltid for å melde flytting til Folkeregisteret den dagen du flytter inn, og ta vare på strømregninger eller annen dokumentasjon ved spesielle forhold.",
      },
      {
        question: "Kan jeg leie ut boligen i 11 måneder og likevel selge skattefritt?",
        answer:
          "Ja, forutsatt at du selv har eid og bodd i boligen i minst 12 måneder før utleien startet, og at kjøpers bud aksepteres før du har vært borte fra boligen i mer enn 12 måneder av de siste 24 månedene.",
      },
      {
        question: "Når må eventuell gevinstskatt betales?",
        answer:
          "Gevinst eller tap føres i skattemeldingen for det året budet ble akseptert (realisasjonsåret), selv om overtakelsen skjer året etter. Ønsker du å unngå restskatt med renter, kan du betale tilleggsforskudd til Skatteetaten innen 31. mai året etter salgsåret.",
      },
    ],
    sources: [
      {
        name: "Skatteetaten (Salg av bolig og eiendom)",
        detail: "Offisielle regler for bo- og eiertid, brukshindring, påkostninger og 22 % gevinstskatt",
        url: "https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/bolig-og-eiendeler/bolig-eiendom-tomt/salg/",
      },
      {
        name: "Lovdata (Skatteloven §§ 9-3 og 9-4)",
        detail: "Lovbestemte vilkår for skattefri realisasjon av bolig, fritidsbolig og tapsfradrag",
        url: "https://lovdata.no/dokument/NL/lov/1999-03-26-14/KAPITTEL_10-1#%C2%A79-3",
      },
      {
        name: "Skatteetaten (Påkostning vs. vedlikehold)",
        detail: "Veiledning om hvilke oppussingskostnader som kan legges til inngangsverdien",
        url: "https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/bolig-og-eiendeler/bolig-eiendom-tomt/salg/kostnader-ved-salg/",
      },
    ],
    relatedToolSlugs: ["capital-gains-tax", "net-cash", "rent-or-sell"],
    relatedGuideSlugs: [
      "selge-arvet-bolig-og-dodsbo",
      "skille-ut-og-selge-tomt",
      "hva-koster-eiendomsmegler",
    ],
    ctaHeadlineNo: "Planlegg riktig salgstidspunkt med lokal eiendomsmegler",
    ctaBodyNo:
      "Få gratis verdivurdering og råd om optimal timing mellom botid, markedssesong og salgspris fra en lokal ekspert.",
    ctaButtonNo: "Få gratis rådgivning og verdivurdering",
  },

  // =========================================================================
  // 5. SELGE BOLIG UTEN Å PUSSE OPP
  // =========================================================================
  {
    slug: "selge-bolig-uten-a-pusse-opp",
    categoryLabel: "Klargjøring og oppussing",
    shortTitleNo: "Pusse opp eller selge som den er?",
    titleNo: "Selge bolig som den er eller pusse opp før salg?",
    subtitleNo:
      "Tallene bak valget i 2026: hvilke tiltak som lønner seg før visning, hvorfor nytt bad og kjøkken ofte gir tap, og hvordan ny avhendingslov fungerer ved salg uten oppussing.",
    seoTitleNo: "Pusse opp før salg eller selge nå? | VurderBoligen",
    seoDescNo:
      "Lønner det seg å pusse opp bad, kjøkken eller maling før salg i 2026? Se håndverkerpriser mot budøkning og reglene i ny avhendingslov.",
    seoKeywordsNo: [
      "pusse opp før salg",
      "selge bolig som den er",
      "selge oppussingsobjekt",
      "pusse opp bad før salg lønner det seg",
      "ny avhendingslov selge som den er",
    ],
    readingMinutes: 6,
    publishedAt: "2026-01-25",
    updatedAt: "2026-11-28",
    updatedLabelNo: "Oppdatert november 2026",
    authorName: "VurderBoligen Redaksjon",
    authorRole: "Norsk boligmarked, verdisetting og regelverk",
    summaryNo:
      "I 2026 lønner lette kosmetiske grep som maling, rydding, småreparasjoner og belysning seg nesten alltid før salg. Større håndverkerprosjekter som totalrenovering av bad (220 000–340 000 kr) eller nytt kjøkken gir derimot ofte netto tap i budrunden. Du kan trygt selge uten å pusse opp når avvik dokumenteres tydelig i en godkjent tilstandsrapport.",
    keyFacts: [
      { label: "Maling og småfiks", value: "Ofte +120 % – 200 % avkastning" },
      { label: "Totalrenovering bad (2026)", value: "220 000 – 340 000 kr (ofte tap)" },
      { label: "Nytt kjøkken inkl. montasje", value: "160 000 – 280 000 kr" },
      { label: "Kjøpers egenandel (Avhl.)", value: "10 000 kr" },
    ],
    sections: [
      {
        id: "hva-lonner-seg-og-hva-gir-tap",
        heading: "Hvilke oppussingsprosjekter lønner seg — og hvilke taper du penger på?",
        paragraphs: [
          "Håndverkerpriser og materialkostnader i Norge har økt kraftig de siste årene. Tall fra Byggstart og Mittanbud viser at en komplett totalrenovering av et normalt bad på 5–7 m² etter TEK17-standard typisk koster 220 000 til 340 000 kroner i 2026. Samtidig opplever eiendomsmeglere at kjøpere sjelden legger mer enn 160 000 til 240 000 kroner ekstra på bordet i budrunden for et nyoppusset bad.",
          "Årsaken er enkel: kjøpere betaler full pris for sin egen drømmestil, men gir rabatt når noen andre har valgt fliser, innredning og kjøkkenfronter for dem. I tillegg risikerer du 5 til 8 uker byggetid, doble boligkostnader og uforutsette funn bak veggene.",
          "Derimot gir rimelige, synlige overflateforbedringer svært god uttelling. Ferskmalt stue og gang i lyse, tidsriktige toner, listverk som sitter på plass, ny silikon i våtrom og gjennomtenkt møblering gjør at boligen fremstår velholdt og innflyttingsklar — noe som utløser flere budgivere.",
        ],
        table: {
          caption: "Typisk håndverkerkostnad vs. estimert effekt i budrunden (Norge 2026)",
          headers: ["Tiltak før salg", "Typisk kostnad (2026)", "Forventet budøkning", "Anbefaling"],
          rows: [
            ["Maling, sparkling og småfiks", "15 000 – 45 000 kr", "35 000 – 90 000 kr", "Anbefales nesten alltid"],
            ["Profesjonell rydding og delstyling", "12 000 – 28 000 kr", "40 000 – 120 000 kr", "Svært høy effekt"],
            ["Lakkere kjøkkenfronter / nye grep", "12 000 – 30 000 kr", "25 000 – 60 000 kr", "Godt alternativ til nytt"],
            ["Nytt kjøkken (fagfolk)", "160 000 – 280 000 kr", "110 000 – 200 000 kr", "Lønner seg sjelden"],
            ["Totalrenovere bad (TG3 -> TG0)", "220 000 – 340 000 kr", "160 000 – 240 000 kr", "Anbefales normalt ikke"],
            ["Nytt tak / utvendig kledning", "250 000 – 450 000 kr", "150 000 – 280 000 kr", "Kun ved aktiv lekkasje"],
          ],
        },
      },
      {
        id: "ny-avhendingslov-forklart",
        heading: "Kan du fortsatt selge «som den er» etter ny avhendingslov?",
        paragraphs: [
          "Fra 1. januar 2022 ble generelle «som den er»-forbehold fjernet ved salg av bolig til forbrukere i Avhendingslova (Lovdata). Mange selgere tror derfor feilaktig at de må totalrenovere eldre boliger før salg for å unngå erstatningskrav.",
          "Det stemmer ikke. Du kan fortsatt selge en eldre bolig, et dødsbo eller et rent oppussingsobjekt uten å røre en hammer — så lenge alle kjente feil, alder og slitasje er grundig dokumentert i en godkjent tilstandsrapport etter forskrift til avhendingslova (NS 3600) og ditt eget egenerklæringsskjema.",
          "Loven sier at kjøper ikke kan reklamere på forhold som er tydelig opplyst i salgsoppgaven og tilstandsrapporten. Et bad med tilstandsgrad TG3 og estimert utbedringskostnad på 250 000–350 000 kroner er fullstendig lovlig å selge som det er, fordi kjøper kjenner risikoen og priser den inn i budet sitt.",
        ],
      },
      {
        id: "sjekkliste-billige-grep",
        heading: "Sjekkliste: 6 rimelige grep som faktisk øker salgsprisen",
        paragraphs: [
          "Vil du hente maksimal salgspris uten å binde opp hundretusener i håndverkerregninger, bør du konsentrere innsatsen om de detaljene kjøpere og takstmenn faktisk legger merke til på en 30 minutters visning.",
        ],
        bullets: [
          "Fiks irriterende småfeil før takstmannen kommer: dryppende kran, løse stikkontakter, knirkende dører, sprukket silikon og manglende taklister fjerner unødige TG2-anmerkninger.",
          "Mal over slitte, mørke eller flekkete vegger i lyse, nøytrale nyanser som gir luftige bilder.",
          "Rydd ut 30–40 % av møbler og personlige eiendeler, og tøm boder og kjeller slik at lagringsplassen virker romslig.",
          "Vask vinduer grundig og skift ut kalde eller defekte lyspærer med varmt, jevnt lys i alle rom.",
          "Klipp plen, spyl terrasse og fjern mose fra inngangspartiet — førsteinntrykket på gårdsplassen setter stemningen før visning.",
          "Samle all dokumentasjon på tidligere utført arbeid (samsvarserklæring, rørleggerfaktura, feierapport) for å redusere kjøpers usikkerhet.",
        ],
      },
      {
        id: "hvem-kjoper-oppussingsobjekter",
        heading: "Hvorfor eldre boliger uten oppussing ofte får sterke budrunder",
        paragraphs: [
          "I norske storbyer og attraktive boligområder finnes det en stor kjøpergruppe som aktivt leter etter usminkede boliger med oppussingsbehov. Det gjelder både håndverkere, barnefamilier med egeninnsats og kjøpere som vil sette sitt eget preg på kjøkken, bad og planløsning fremfor å betale for forrige eiers stilvalg.",
          "Når prisen settes realistisk i forhold til tilstandsrapporten, ser disse kjøperne tydelig potensialet og konkurrerer ofte hardt i budrunden. Samtidig slipper du som selger hele risikoen for forsinkelser, prisøkning hos entreprenør og feil i nyutført arbeid som du selv ville måttet garantere for i fem år.",
        ],
      },
      {
        id: "snakk-med-megler-for-du-begynner",
        heading: "Hent inn meglerens råd før du bestiller håndverkere",
        paragraphs: [
          "Den største feilen boligselgere gjør er å bruke 300 000 kroner på oppussing først og invitere eiendomsmegleren etterpå. Inviter i stedet én til to lokale meglere på uforpliktende befaring før du gjør noe som helst.",
          "En erfaren lokal megler ser umiddelbart hva kjøpergruppen i akkurat ditt nabolag betaler ekstra for — og hva som bare er bortkastede penger. Kombiner meglerens råd med vår «Selge som den er»-kalkulator nedenfor for å se regnestykket krone for krone.",
        ],
      },
    ],
    faqs: [
      {
        question: "Bør jeg pusse opp badet hvis det har TG3 før jeg selger?",
        answer:
          "Som hovedregel nei. Et nytt bad etter dagens forskrift koster vanligvis 220 000–340 000 kr, mens prisøkningen i budrunden ofte bare dekker 65–75 % av kostnaden. Selg heller med tydelig beskrivelse i tilstandsrapporten og pris boligen riktig.",
      },
      {
        question: "Hva skjer hvis takstmannen gir TG2 eller TG3 i tilstandsrapporten?",
        answer:
          "TG2 (vesentlige avvik) og TG3 (store eller alvorlige avvik) er svært vanlig på norske boliger over 15–20 år og betyr ikke at boligen er uselgelig. Det beskytter deg tvert imot juridisk mot senere reklamasjoner fra kjøper fordi forholdene er tydelig opplyst før budgivning.",
      },
      {
        question: "Lønner det seg å forbedre energimerkingen før boligsalg?",
        answer:
          "Enkelte rimelige tiltak som å montere luft-til-luft varmepumpe (20 000–30 000 kr) eller oppgradere energiattesten korrekt før salg kan gi god effekt fordi grønne boliglån i bankene krever energikarakter A eller B. Dyre fasade- eller vindusutskiftninger alene betaler seg derimot sjelden før salg.",
      },
      {
        question: "Bør jeg tegne boligselgerforsikring når jeg selger en eldre bolig uten å pusse opp?",
        answer:
          "Ja, det anbefales i de fleste tilfeller. Selv med god tilstandsrapport kan skjulte feil (for eksempel råte i lukkede konstruksjoner) dukke opp etter overtakelse, og forsikringen håndterer eventuelle krav fra kjøper i fem år.",
      },
    ],
    sources: [
      {
        name: "Lovdata (Avhendingslova)",
        detail: "Gjeldende lovverk for tilstandsrapport, opplysningsplikt og kjøpers 10 000 kr egenandel",
        url: "https://lovdata.no/dokument/NL/lov/1992-07-03-93",
      },
      {
        name: "Byggstart",
        detail: "Norske 2025/2026-priser for totalrenovering av bad, kjøkken, tak og maling",
        url: "https://www.byggstart.no/pris",
      },
      {
        name: "Forbrukerrådet",
        detail: "Råd til boligselgere om tilstandsrapport, egenerklæring og trygt salg",
        url: "https://www.forbrukerradet.no/forside/bolig/selge-bolig/",
      },
      {
        name: "DiBK (TEK17)",
        detail: "Byggteknisk forskrift og dokumentasjonskrav for våtrom og oppgraderinger",
        url: "https://www.dibk.no/regelverk/byggteknisk-forskrift-tek17",
      },
    ],
    relatedToolSlugs: ["sell-as-is", "energy-rating", "net-cash"],
    relatedGuideSlugs: [
      "verdivurdering-og-e-takst",
      "hva-koster-eiendomsmegler",
      "selge-arvet-bolig-og-dodsbo",
    ],
    ctaHeadlineNo: "Få meglerens ærlige vurdering før du bruker penger på oppussing",
    ctaBodyNo:
      "Få gratis befaring fra en lokal megler som forteller deg hva du kan selge boligen for i dag — og hvilke små grep som faktisk lønner seg.",
    ctaButtonNo: "Få gratis vurdering før oppussing",
  },

  // =========================================================================
  // 6. SKILLE UT OG SELGE TOMT
  // =========================================================================
  {
    slug: "skille-ut-og-selge-tomt",
    categoryLabel: "Tomt og eiendomsutvikling",
    shortTitleNo: "Skille ut og selge tomt",
    titleNo: "Skille ut tomt og selge til utbygger: Regler og verdiøkning",
    subtitleNo:
      "Alt grunneiere og boligeiere med stor tomt må vite i 2026: krav til tomtestørrelse, %-BYA og reguleringsplan, søknadsprosess, 22 % gevinstskatt og forhandling med utbygger.",
    seoTitleNo: "Skille ut og selge tomt (2026) | VurderBoligen",
    seoDescNo:
      "Slik skiller du ut tomt og selger til utbygger i Norge i 2026. Se krav til areal, %-BYA, fradeling, 22 % tomteskatt og når tomtesalg lønner seg.",
    seoKeywordsNo: [
      "skille ut tomt",
      "fradele tomt regler",
      "selge tomt til utbygger",
      "skatt salg av tomt",
      "utnyttelsesgrad bya tomt",
    ],
    readingMinutes: 7,
    publishedAt: "2026-01-28",
    updatedAt: "2026-11-28",
    updatedLabelNo: "Oppdatert november 2026",
    authorName: "VurderBoligen Redaksjon",
    authorRole: "Norsk boligmarked, verdisetting og regelverk",
    summaryNo:
      "Har du en enebolig på stor tomt (typisk over 1 000–1 200 m²), kan fradeling eller samlet salg til utbygger ofte gi 15–50 % høyere samlet pris enn et vanlig boligsalg. Om tomten kan deles, avgjøres av Plan- og bygningsloven og kommunens reguleringsplan — blant annet krav til utnyttelsesgrad (%-BYA), minste tomtestørrelse, adkomst (vei) og vann og avløp (VA). Merk at eventuell gevinst ved salg av fradelt, ubebygd tomt alltid beskattes med 22 %, så sjekk alltid nettoen etter skatt før du velger løsning.",
    keyFacts: [
      { label: "Typisk minstekrav tomt", value: "600 – 800 m² per parsell" },
      { label: "Typisk utnyttelse småhus", value: "18 % – 30 % BYA" },
      { label: "Saksbehandling + oppmåling", value: "3 – 9 måneder" },
      { label: "Skatt ved salg av fradelt tomt", value: "22 % gevinstskatt" },
    ],
    sections: [
      {
        id: "nar-kan-du-skille-ut-tomt",
        heading: "Når kan du skille ut en del av hagen som egen byggetomt?",
        paragraphs: [
          "Om tomten din kan fradeles avhenger først og fremst av gjeldende reguleringsplan og kommuneplanens arealdel i kommunen der eiendommen ligger. Selv om mange kommuner historisk har operert med 600 til 800 kvadratmeter som veiledende minstekrav per eneboligtomt, finnes det store lokale forskjeller.",
          "I tillegg til selve tomtestørrelsen vurderer plan- og bygningsetaten utnyttelsesgraden (ofte målt som %-BYA, altså prosent bebygd areal inkludert parkering), krav til brukbart uteoppholdsareal (MUA), avkjørsel mot offentlig vei, tilgang til vann og avløp (VA) samt natur- og terrengforhold. I Oslo strammet for eksempel den reviderte småhusplanen inn til maksimalt 18 % BYA og krav om 60 % grøntareal, noe som har redusert antall delebare eplehager i hovedstaden.",
          "Før du bruker penger på arkitekt eller advokat, bør du hente ut reguleringskart og bestemmelser fra kommunens kartportal, eller bestille en forhåndskonferanse med kommunens byggesaksavdeling.",
        ],
        table: {
          caption: "Sentrale faktorer som avgjør om tomten din kan fradeles i Norge (2026)",
          headers: ["Kravområde", "Hva kommunen sjekker", "Typisk tommelfingerregel"],
          rows: [
            ["Tomtestørrelse", "Minste tillatte areal per ny boligtomt", "600 – 800 m² (mindre for rekkehus)"],
            ["Utnyttelsesgrad (%-BYA)", "Bebygd flate på både gammel og ny tomt", "18 % – 30 % BYA (sjekk reguleringsplan)"],
            ["Vei og avkjørsel", "Siktkrav, bredde og snuplass (pbl. § 27-4)", "Sikret tinglyst veirett til offentlig vei"],
            ["Vann og avløp (VA)", "Kapasitet og tilkoblingsrett (pbl. § 27-1/2)", "Tinglyst rett til ledninger over nabogrunn"],
            ["Uteareal og støy", "Solrikt, flatt uteoppholdsareal (MUA)", "Ofte 150–300 m² per enebolig"],
          ],
        },
      },
      {
        id: "skattefellen-fradeling-vs-samlet-salg",
        heading: "Den store skattefellen: Selge fradelt tomt vs. hele eiendommen samlet",
        paragraphs: [
          "Mange boligeiere regner bare på brutto tomtepris og glemmer skatten. Etter Skatteloven § 9-3 (8) er gevinst ved salg av ubebygd tomt alltid skattepliktig med 22 prosent — uansett hvor lenge du har eid og bodd på eiendommen. Dette gjelder både når du skiller ut en del av hagen og selger den separat, og når du selger hele eiendommen til en utbygger dersom prisen i hovedsak bestemmes av tomte- og utbyggingsverdien (tomteverdiunntaket).",
          "Dersom du derimot selger boligen med «naturlig arrondert tomt» til en vanlig boligkjøper etter å ha oppfylt bo- og eiertid (12 av 24 måneder), er hele salgssummen 100 prosent skattefri. Skatteetaten vurderer konkret om prisen du får fra en utbygger er vesentlig høyere enn det en ordinær boligkjøper ville betalt for eiendommen som bolig.",
          "Regn alltid på begge alternativene etter skatt før du signerer. Hvis du får 9 500 000 kr skattefritt fra en vanlig kjøper, men 10 800 000 kr fra en utbygger der gevinsten på 6 000 000 kr beskattes med 22 % (1 320 000 kr i skatt), sitter du faktisk igjen med omtrent det samme — eller mindre — etter skatt. Ved usikkerhet kan du be Skatteetaten om en bindende forhåndsuttalelse (BFU) før du selger.",
        ],
      },
      {
        id: "kostnader-og-prosess-fradeling",
        heading: "Hva koster det å skille ut en tomt — og hvor lang tid tar det?",
        paragraphs: [
          "Å gjennomføre en formell delingssøknad og oppmålingsforretning tar normalt mellom 3 og 9 måneder, avhengig av kommunens saksbehandlingstid og om det må søkes dispensasjon eller nabovarsles med merknader.",
          "De direkte gebyrene består av kommunalt delingsgebyr (søknad om opprettelse av ny grunneiendom), oppmålingsgebyr for grensemerking, kartforretning og tinglysingsgebyr hos Kartverket (545 kr i 2026). Samlede kommunale gebyrer ligger typisk mellom 35 000 og 75 000 kroner. Kommer det krav om opparbeidelse av vei, vann og avløp til tomtegrensen, kan kostnaden øke med 150 000 til 400 000 kroner.",
          "Et godt alternativ for mange grunneiere er å selge tomten med forbehold om godkjent fradeling — eller la utbygger ta både kostnaden og risikoen for regulering, oppmåling og VA-tilkobling i bytte mot en avtalt kjøpesum.",
        ],
      },
      {
        id: "selge-til-utbygger-uten-a-tape",
        heading: "Slik forhandler du med utbyggere uten å selge for billig",
        paragraphs: [
          "Eier du en attraktiv eiendom med utviklingspotensial, har du kanskje allerede fått brev eller telefoner fra utbyggere som ønsker å kjøpe direkte uten megler. Vær svært forsiktig med å akseptere det første direktebudet — uten konkurranse risikerer du å gi bort flere hundre tusen kroner i tomteverdi.",
        ],
        bullets: [
          "Skap konkurranse i det åpne markedet: Flere utbyggere og selvbyggere som byr mot hverandre gir nesten alltid vesentlig høyere pris enn et lukket direktesalg.",
          "Sjekk opsjonsavtaler nøye: Mange utbyggere foreslår opsjon der de først betaler etter godkjent rammetillatelse (12–24 mnd frem i tid). Krev i så fall vederlag for båndleggingstiden, klare tidsfrister og solid bankgaranti.",
          "Sikre eksisterende bolig hvis du kun selger hagetomten: Tinglys nødvendige rettigheter til utsikt, høydebegrensning på nybygg, felles innkjørsel og istandsetting av din egen hage etter anleggsperioden.",
          "Bruk en lokal megler eller eiendomsrådgiver som kjenner utbyggernes kalkyler (råtomtverdi per m² utbyggbar BRA) i din kommune.",
        ],
      },
      {
        id: "slik-estimerer-du-tomteverdien",
        heading: "Slik beregner utbyggere verdien på tomten din",
        paragraphs: [
          "En profesjonell utbygger regner baklengs fra ferdig salgspris på boligene som kan bygges på tomten. De tar forventet salgsinntekt per kvadratmeter (BRA-i) for nybygg i nabolaget, trekker fra entreprisekostnader, prosjektering, finansiering, meglerkostnader og egen fortjenestemargin (typisk 12–18 %). Restbeløpet utgjør maksimal råtomtverdi utbyggeren kan betale.",
          "I attraktive pressområder utgjør råtomtverdien ofte 20 til 35 prosent av ferdig utsalgspris på nybygget. Bruk vår kalkulator for tomtedeling og BYA/BRA nedenfor for å se veiledende utbyggingspotensial på din tomt før du inviterer en lokal megler på befaring.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hvor stor tomt må jeg ha for å kunne skille ut en ny boligtomt?",
        answer:
          "Som en grov tommelfingerregel trenger du ofte minst 1 200 til 1 600 m² samlet tomt for å sitte igjen med to eneboligtomter på 600–800 m² hver. I områder regulert for tomannsbolig eller rekkehus kan mindre tomter deles, mens strengere småhusplaner (som Oslo med 18 % BYA) krever mer areal.",
      },
      {
        question: "Kan jeg selge en del av hagen min skattefritt?",
        answer:
          "Nei. Salg av fradelt, ubebygd tomt er alltid skattepliktig med 22 % gevinstskatt etter Skatteloven § 9-3 (8), selv om du har bodd på eiendommen i flere tiår. Du får fradrag for forholdsmessig del av opprinnelig inngangsverdi samt alle delings-, oppmålings- og meglerkostnader.",
      },
      {
        question: "Bør jeg søke fradeling før jeg selger, eller la kjøper gjøre det?",
        answer:
          "En ferdig godkjent og fradelt tomt oppnår normalt høyest pris fordi både privatpersoner (selvbyggere) og utbyggere kan by uten reguleringsrisiko. Ønsker du null utlegg og mindre ventetid, kan du selge hele eiendommen i det åpne markedet eller avtale salg med forbehold om delingstillatelse.",
      },
      {
        question: "Hva er en bindende forhåndsuttalelse (BFU) fra Skatteetaten?",
        answer:
          "En BFU er en skriftlig, bindende avgjørelse fra Skatteetaten før salget gjennomføres, som avklarer om et konkret eiendomssalg blir skattefritt eller skattepliktig som tomtesalg. Gebyret for privatpersoner er beskjedent sammenlignet med skatterisikoen ved store tomtesalg.",
      },
    ],
    sources: [
      {
        name: "Lovdata (Plan- og bygningsloven)",
        detail: "Regler om reguleringsplan, fradeling, vei, vann, avløp og dispensasjon",
        url: "https://lovdata.no/dokument/NL/lov/2008-06-27-71",
      },
      {
        name: "Kartverket (Dele eller endre eiendom)",
        detail: "Veiledning om fradeling av grunneiendom, oppmåling og matrikkelføring",
        url: "https://www.kartverket.no/eiendom/dele-eller-endre-eiendom",
      },
      {
        name: "Skatteetaten (Salg av tomt)",
        detail: "Regler om 22 % gevinstskatt ved salg av ubebygd tomt og tomteverdiunntaket",
        url: "https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/bolig-og-eiendeler/bolig-eiendom-tomt/salg/salg-av-tomt/",
      },
      {
        name: "DiBK (Grad av utnytting)",
        detail: "Offisielle norske beregningsregler for %-BYA, BRA og etasjeantall",
        url: "https://www.dibk.no/regelverk/byggteknisk-forskrift-tek17",
      },
    ],
    relatedToolSlugs: ["land-buildability", "capital-gains-tax", "price-per-m2"],
    relatedGuideSlugs: [
      "skatt-ved-salg-av-bolig",
      "verdivurdering-og-e-takst",
      "hva-koster-eiendomsmegler",
    ],
    ctaHeadlineNo: "Lurer du på hva tomten og boligen din er verdt for utbyggere?",
    ctaBodyNo:
      "Få gratis verdivurdering fra en lokal eiendomsmegler som vurderer både ordinært boligsalg og utbyggingspotensial.",
    ctaButtonNo: "Få gratis tomte- og boligvurdering",
  },
];

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  const normalized = slug.trim().toLowerCase();
  return NORWAY_GUIDES.find((g) => g.slug === normalized);
}
