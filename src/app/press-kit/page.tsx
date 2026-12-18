import type { Metadata } from "next";
import { PressKitPage } from "@/features/press-kit";

export const metadata: Metadata = {
  title: "Press Kit & Brand Guidelines | Looma One",
  description:
    "Official Looma One logos, colour palette, typefaces, usage rules and ready-to-publish press descriptions.",
  openGraph: {
    title: "Press Kit & Brand Guidelines | Looma One",
    description: "Logos, colour palette, typography and press descriptions for Looma One.",
    type: "website",
  },
};

export default function PressKitRoute() {
  return <PressKitPage />;
}
