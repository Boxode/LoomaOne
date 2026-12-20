import type { Metadata } from "next";
import { SharedMemoryPage } from "@/features/shared-memory";

export const metadata: Metadata = {
  title: "Shared AI Memory",
  description:
    "How Looma Docs remembers each document's goal, tone, recent edits and accepted suggestions on your machine, and where shared memory across the Looma One suite is heading.",
  openGraph: {
    title: "Shared AI Memory | Looma One",
    description:
      "Per-document AI memory in Looma Docs, stored on your machine, and the roadmap for one memory across the suite.",
    type: "website",
  },
};

export default function SharedMemoryRoute() {
  return <SharedMemoryPage />;
}
