import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES, OG_IMAGE_URL, SITE_URL } from "@/lib/seo";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Kontakt oss — Send en melding | VurderBoligen",
  description:
    "Har du spørsmål om boligsalg, kalkulatorene våre, samarbeid eller personvern? Send oss en melding via vårt kontaktskjema, så svarer vi innen én virkedag.",
  alternates: { canonical: `${SITE_URL}/kontakt` },
  openGraph: {
    title: "Kontakt oss | VurderBoligen",
    description:
      "Send oss en melding om boligsalg, kalkulatorene eller samarbeid.",
    url: `${SITE_URL}/kontakt`,
    siteName: "VurderBoligen",
    locale: "nb_NO",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontakt oss | VurderBoligen",
    description:
      "Send oss en melding om boligsalg, kalkulatorene eller samarbeid.",
    images: [OG_IMAGE_URL],
  },
};

export default function KontaktPage() {
  return <ContactFormClient />;
}
