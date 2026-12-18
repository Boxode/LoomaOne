import type { Metadata } from "next";
import { NewsroomIndex } from "@/features/newsroom";

export const metadata: Metadata = {
  title: "News & Engineering Notes | Looma One",
  description:
    "Product releases, engineering decisions and practical guides from the team building Looma One: one AI, one shared memory, all your work.",
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: {
    title: "News & Engineering Notes | Looma One",
    description: "Product releases, engineering decisions and practical guides from Looma One.",
    type: "website",
  },
};

export default function BlogPage() {
  return <NewsroomIndex />;
}
