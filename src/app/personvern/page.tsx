import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES, OG_IMAGE_URL, SITE_URL } from "@/lib/seo";
import { PrivacyPolicyClient } from "@/components/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Personvernerklæring og GDPR | VurderBoligen",
  description:
    "Les hvordan VurderBoligen behandler personopplysninger, informasjonskapsler og verdivurderingsforespørsler i tråd med norsk personvernlovgivning og GDPR.",
  alternates: { canonical: `${SITE_URL}/personvern` },
  openGraph: {
    title: "Personvernerklæring og GDPR | VurderBoligen",
    description:
      "Slik behandler VurderBoligen personopplysninger og GDPR.",
    url: `${SITE_URL}/personvern`,
    siteName: "VurderBoligen",
    locale: "nb_NO",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Personvernerklæring og GDPR | VurderBoligen",
    description:
      "Slik behandler VurderBoligen personopplysninger og GDPR.",
    images: [OG_IMAGE_URL],
  },
};

export default function PersonvernPage() {
  return <PrivacyPolicyClient />;
}
