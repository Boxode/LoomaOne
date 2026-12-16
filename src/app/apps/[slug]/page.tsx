import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  APP_ORDER,
  AppShowcasePage,
  getAppPage,
  getSiblingApps,
  type AppPageSlug,
} from "@/features/suite-apps";

interface AppPageRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: AppPageSlug }> {
  return APP_ORDER.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: AppPageRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppPage(slug, "en");
  if (!app) {
    return {
      title: "App not found",
    };
  }

  return {
    title: app.seoTitle,
    description: app.seoDescription,
    openGraph: {
      title: `${app.name} | Looma One`,
      description: app.seoDescription,
      type: "website",
      locale: "en_US",
    },
  };
}

async function AppRouteContent({ params }: AppPageRouteProps) {
  const { slug } = await params;
  const app = getAppPage(slug);

  if (!app) {
    notFound();
  }

  const siblings = getSiblingApps(app.slug);

  return <AppShowcasePage app={app} siblings={siblings} />;
}

export default function AppPage({ params }: AppPageRouteProps) {
  return (
    <Suspense fallback={<main className="min-h-screen flex-1 bg-[#07080B]" />}>
      <AppRouteContent params={params} />
    </Suspense>
  );
}
