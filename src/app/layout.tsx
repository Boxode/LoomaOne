import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { DEFAULT_LOCALE, getSiteContent } from "@/features/landing/content";
import { PUBLIC_ASSETS } from "@/shared/lib/assets";
import { CursorGlow, Footer, LocaleProvider, Navbar, SmoothScrollProvider } from "@/shared/layout";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const content = getSiteContent(DEFAULT_LOCALE);
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://getlooma.one";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Looma One",
  title: {
    default: content.meta.title,
    template: "%s | Looma One",
  },
  description: content.meta.description,
  keywords: [
    "Looma One",
    "Boxode",
    "Looma Docs",
    "Looma Sheets",
    "Looma Slides",
    "Looma PDF",
    "AI productivity suite",
    "local-first office suite",
    "open-source office suite",
    "Rust Tauri office suite",
    "offline Windows docs",
    "MCP local AI",
    "BYOK productivity",
  ],
  authors: [{ name: "Boxode", url: "https://github.com/boxode" }],
  creator: "Boxode",
  publisher: "Boxode",
  category: "productivity",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: [
      { url: PUBLIC_ASSETS.favicon.ico, sizes: "48x48" },
      { url: PUBLIC_ASSETS.favicon.png96, type: "image/png", sizes: "96x96" },
      { url: PUBLIC_ASSETS.favicon.png32, type: "image/png", sizes: "32x32" },
      { url: PUBLIC_ASSETS.favicon.png16, type: "image/png", sizes: "16x16" },
    ],
    shortcut: [PUBLIC_ASSETS.favicon.ico],
    apple: [{ url: PUBLIC_ASSETS.favicon.appleTouch, sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { title: "Looma One", capable: true, statusBarStyle: "black-translucent" },
  other: { "msapplication-config": "/favicon/browserconfig.xml" },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "es-MX": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_MX"],
    url: siteUrl,
    siteName: "Looma One",
    title: content.meta.title,
    description: content.meta.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Looma One — Your entire workspace, woven in real time.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.title,
    description: content.meta.description,
    creator: "@boxode",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      "index": true,
      "follow": true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#05060A",
  colorScheme: "dark",
};

const SOFTWARE_APPLICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Looma One",
  "url": siteUrl,
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, Windows 10, Windows 11, macOS",
  "softwareVersion": content.meta.versionPlaceholder,
  "description": content.meta.description,
  "publisher": {
    "@type": "Organization",
    "name": "Boxode",
    "url": "https://github.com/boxode",
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
  },
  "featureList": [
    "Looma Docs: native Rust + Tauri v2 word processor with OpenXML .docx engine, Local AI, and MCP",
    "Looma Sheets: natural-language formulas and live linked ranges",
    "Looma Slides: branded decks synchronized with documents and data",
    "Looma PDF: native PDF editing, permanent redaction, SHA-256 signatures, and offline OCR",
    "Looma One Desktop: unified installer and launcher (.exe / .msi / .dmg) with full offline support",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-bg text-text">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SOFTWARE_APPLICATION_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-(--z-skip) focus:rounded-full focus:bg-ai-star focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#05060A]"
        >
          {content.skipToContent}
        </a>

        {/* Subtle cosmic film grain */}
        <div
          aria-hidden="true"
          className="cosmic-grain pointer-events-none fixed inset-0 z-(--z-starfield)"
        />

        <LocaleProvider initialLocale={DEFAULT_LOCALE}>
          <SmoothScrollProvider>
            <CursorGlow />
            <Navbar />
            {children}
            <Footer />
          </SmoothScrollProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
