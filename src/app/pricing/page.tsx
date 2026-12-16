import type { Metadata } from "next";
import { PricingPageExperience } from "@/features/pricing/components/PricingPageExperience";

export const metadata: Metadata = {
  title: "Pricing & AI Credits | Looma One & Studio",
  description:
    "Transparent plans for Looma One and Looma Studio: free open-source office suite plus monthly AI credit pools for image, video, and photo editing.",
};

export default function PreciosPage() {
  return <PricingPageExperience />;
}
