import type { Metadata } from "next";
import { FaqPageClient } from "@/features/trust-and-support/components/InstitutionalPagesClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Looma One",
  description:
    "Direct answers on document privacy, Shared AI Memory, offline desktop support, file compatibility, and AI credits.",
};

export default function FaqPage() {
  return <FaqPageClient />;
}
