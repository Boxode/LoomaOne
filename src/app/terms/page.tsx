import type { Metadata } from "next";
import { TermsPageClient } from "@/features/trust-and-support/components/InstitutionalPagesClient";

export const metadata: Metadata = {
  title: "Terms of Service | Looma One",
  description:
    "Clear terms for Looma One on web and desktop: 100% content ownership, AI credit usage, and open file compatibility.",
};

export default function TermsPage() {
  return <TermsPageClient />;
}
