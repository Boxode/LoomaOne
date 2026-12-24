import type { Metadata } from "next";
import { ArgusZeroPage } from "@/features/argus-zero";

export const metadata: Metadata = {
  title: "Argus Zero",
  description:
    "Argus Zero is an open-source, self-hosted GitHub App that reviews every pull request and push for malicious code, leaked secrets and vulnerabilities, audits your repositories daily and re-runs failed Actions.",
  openGraph: {
    title: "Argus Zero | Looma One",
    description:
      "A self-hosted GitHub App that reviews pull requests, audits repositories every day and re-runs failed Actions. Apache 2.0.",
    type: "website",
  },
};

export default function ArgusZeroRoute() {
  return <ArgusZeroPage />;
}
