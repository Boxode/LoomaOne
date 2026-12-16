import type { Metadata } from "next";
import { PrivacyPageClient } from "@/features/trust-and-support/components/InstitutionalPagesClient";

export const metadata: Metadata = {
  title: "Privacy Notice | Looma One",
  description:
    "Looma One privacy policy: your documents never train public models, full offline desktop mode, and total control over your data.",
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
