import type { Metadata } from "next";
import { ContactPageClient } from "@/features/trust-and-support/components/InstitutionalPagesClient";

export const metadata: Metadata = {
  title: "Contact on Discord | Looma One",
  description:
    "Direct Looma One support and community contact on Discord. Open channels for technical support, bug reports, product feedback, and legal inquiries.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
