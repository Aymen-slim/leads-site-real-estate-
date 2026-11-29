import type { Metadata } from "next";
import { ThankYouClient } from "@/components/ThankYouClient";

export const metadata: Metadata = {
  title: "Takk for din forespørsel | VurderBoligen",
  description: "Din forespørsel om gratis verdivurdering er registrert.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default function TakkPage() {
  return <ThankYouClient />;
}
