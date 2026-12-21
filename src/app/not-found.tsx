import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Home } from "lucide-react";
import { SwissCross } from "@/features/suite-apps/components/showcase/SwissCross";
import { AppEmblem } from "@/shared/ui";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has moved.",
  robots: { index: false, follow: true },
};

const ACCENT = "#22D3EE";

/**
 * Bilingual text without client JavaScript: both strings are rendered and the
 * `html[lang]` attribute (kept in sync by LocaleProvider) hides the other one.
 * The root not-found ships with every route, so it stays a Server Component.
 */
function L({ es, en }: { es: ReactNode; en: ReactNode }) {
  return (
    <>
      <span data-locale="en">{en}</span>
      <span data-locale="es-MX">{es}</span>
    </>
  );
}

const DESTINATIONS = [
  {
    href: "/",
    es: { title: "Inicio", note: "La suite Looma One completa." },
    en: { title: "Home", note: "The full Looma One suite." },
  },
  {
    href: "/apps/docs",
    es: { title: "Looma Docs", note: "Procesador de textos con IA y fidelidad .docx." },
    en: { title: "Looma Docs", note: "Word processor with AI and .docx fidelity." },
  },
  {
    href: "/shared-memory",
    es: { title: "Memoria compartida de IA", note: "Cómo la IA recuerda cada documento." },
    en: { title: "Shared AI memory", note: "How the AI remembers each document." },
  },
  {
    href: "/pricing",
    es: { title: "Precios", note: "Planes y modelos de IA disponibles." },
    en: { title: "Pricing", note: "Plans and available AI models." },
  },
  {
    href: "/faq",
    es: { title: "Preguntas frecuentes", note: "Respuestas directas sobre la suite." },
    en: { title: "FAQ", note: "Straight answers about the suite." },
  },
  {
    href: "/contact",
    es: { title: "Contacto", note: "Escríbenos si algo no funciona." },
    en: { title: "Contact", note: "Write to us if something is broken." },
  },
];

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      {/* Drafting grid behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-160 opacity-[0.06] mask-[linear-gradient(to_bottom,black_55%,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,239,245,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,239,245,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Coordinate strip */}
      <div className="mx-auto max-w-315 px-4 pt-24 sm:px-8 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[rgba(237,239,245,0.14)] bg-[#07080B]/85 px-3 py-2.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] sm:px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-(--muted-strong) transition-colors hover:text-(--ai-star)"
          >
            <Home size={12} aria-hidden="true" />
            <L es="Volver al inicio" en="Back to home" />
          </Link>
          <span className="flex items-center gap-2">
            <span className="hidden text-(--muted) sm:inline">ERR_404</span>
            <span className="hidden text-[rgba(237,239,245,0.22)] sm:inline">/</span>
            <span style={{ color: ACCENT }}>
              <L es="RUTA NO ENCONTRADA" en="ROUTE NOT FOUND" />
            </span>
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-315 px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-(--muted)">
              <L es="ERROR 404 · PÁGINA NO ENCONTRADA" en="ERROR 404 · PAGE NOT FOUND" />
            </p>

            <p
              aria-hidden="true"
              className="mt-4 font-serif text-[clamp(7rem,20vw,13.5rem)] leading-[0.82] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(237,239,245,0.55)]"
            >
              4<span className="italic [-webkit-text-stroke:1px_#22D3EE]">0</span>4
            </p>

            <h1 className="mt-6 max-w-[16ch] font-serif text-[2.4rem] leading-[1.02] tracking-tight text-(--text) sm:text-[3.4rem]">
              <L
                es={
                  <>
                    Esta página{" "}
                    <span className="italic" style={{ color: ACCENT }}>
                      no está
                    </span>{" "}
                    en el documento.
                  </>
                }
                en={
                  <>
                    This page{" "}
                    <span className="italic" style={{ color: ACCENT }}>
                      isn&apos;t
                    </span>{" "}
                    in the document.
                  </>
                }
              />
            </h1>
            <p className="mt-5 max-w-[52ch] text-[1rem] leading-relaxed text-(--muted-strong) sm:text-[1.06rem]">
              <L
                es="Puede que el enlace esté mal escrito o que la página haya cambiado de dirección. Estos son los mejores lugares para seguir."
                en="The link may be mistyped, or the page may have moved. These are the best places to continue."
              />
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex h-12 items-center gap-2 rounded-sm border border-[#FFF4E0] bg-[#FFF4E0] px-5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#05060A] shadow-[3px_3px_0px_rgba(255,244,224,0.28)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Home size={14} aria-hidden="true" />
                <L es="Volver al inicio" en="Back to home" />
              </Link>
              <Link
                href="/apps/docs"
                className="inline-flex h-12 items-center gap-2 rounded-sm border border-[rgba(237,239,245,0.26)] bg-[#0D1017] px-5 font-mono text-xs uppercase tracking-[0.06em] text-(--text) transition-colors hover:border-(--text) hover:bg-[#141822]"
              >
                <L es="Ir a Looma Docs" en="Go to Looma Docs" />
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Instrument: a document that suggests the way back */}
          <div className="lg:col-span-5">
            <div className="relative p-2 sm:p-3">
              <SwissCross className="absolute top-0 left-0" />
              <SwissCross className="absolute top-0 right-0" />
              <SwissCross className="absolute bottom-0 left-0" />
              <SwissCross className="absolute right-0 bottom-0" />

              <div className="overflow-hidden rounded-[6px] border border-[rgba(237,239,245,0.16)] bg-[#080A0F] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]">
                <div className="flex items-center justify-between gap-3 border-b border-[rgba(237,239,245,0.12)] bg-[#0A0C12] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <AppEmblem app="docs" size={20} />
                    <span className="truncate font-mono text-xs text-(--text)">
                      ~/looma/404.docx
                    </span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border border-[#F87171]/35 bg-[#F87171]/10 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#FCA5A5]">
                    <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
                    <L es="Sin resultados" en="No match" />
                  </span>
                </div>

                <div className="bg-[#0E1118] p-4 sm:p-6">
                  <div
                    className="bg-white px-5 py-6 font-sans text-[15px] leading-7 text-[#1F2937] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)] sm:px-7"
                    style={{ "--specimen-accent": "#0369A1" } as CSSProperties}
                  >
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#6B7280]">
                      <L es="Sugerencia de IA" en="AI suggestion" />
                    </p>
                    <p className="mt-2">
                      <L
                        es={
                          <>
                            La página que buscas
                            <span className="docs-specimen-ghost">
                              {" "}
                              no existe, pero el inicio sí.
                            </span>
                          </>
                        }
                        en={
                          <>
                            The page you are looking for
                            <span className="docs-specimen-ghost">
                              {" "}
                              doesn&apos;t exist, but home does.
                            </span>
                          </>
                        }
                      />
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[rgba(237,239,245,0.1)] px-4 py-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] text-(--muted-strong)">
                    <kbd className="not-found-key inline-flex h-6 items-center rounded-[4px] border border-[rgba(237,239,245,0.2)] bg-[#10131B] px-2 text-[#EDEFF5] shadow-[0_2px_0_rgba(0,0,0,0.6)]">
                      Tab
                    </kbd>
                    <L es="Aceptar sugerencia" en="Accept suggestion" />
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-(--muted)">
                    HTTP 404
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations ledger */}
      <section
        aria-labelledby="nf-destinations"
        className="border-t border-[rgba(237,239,245,0.14)] bg-[#0A0C12]"
      >
        <div className="mx-auto max-w-315 px-4 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-4 pb-8 lg:flex-row lg:items-end">
            <div>
              <p
                className="font-mono text-[0.64rem] uppercase tracking-[0.16em]"
                style={{ color: ACCENT }}
              >
                <L es="DESTINOS SUGERIDOS" en="SUGGESTED DESTINATIONS" />
              </p>
              <h2
                id="nf-destinations"
                className="mt-2 font-serif text-[2rem] leading-[1.04] tracking-[-0.02em] text-(--text) sm:text-[2.6rem]"
              >
                <L es="Retoma el hilo desde aquí." en="Pick up the thread from here." />
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm leading-relaxed text-(--muted-strong)">
              <L
                es="Si llegaste aquí desde un enlace de nuestro sitio, avísanos en Contacto para corregirlo."
                en="If a link on our site brought you here, let us know through Contact so we can fix it."
              />
            </p>
          </div>

          <ul className="border-t-2 border-(--text)">
            {DESTINATIONS.map((d, i) => (
              <li key={d.href} className="border-b border-[rgba(237,239,245,0.14)]">
                <Link
                  href={d.href}
                  className="group grid grid-cols-[36px_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 transition-colors hover:bg-white/2 sm:grid-cols-[56px_260px_1fr_auto] sm:px-2"
                >
                  <span className="font-mono text-xs text-(--muted) transition-colors group-hover:text-[#22D3EE]">
                    0{i + 1}
                  </span>
                  <span className="text-base font-medium text-(--text)">
                    <L es={d.es.title} en={d.en.title} />
                  </span>
                  <span className="col-start-2 text-sm text-(--muted-strong) sm:col-start-3">
                    <L es={d.es.note} en={d.en.note} />
                  </span>
                  <span className="col-start-3 row-start-1 inline-flex items-center gap-3 justify-self-end sm:col-start-4">
                    <span className="hidden font-mono text-[0.66rem] text-(--muted) md:inline">
                      {d.href}
                    </span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="text-(--muted-strong) transition-transform group-hover:translate-x-1 group-hover:text-[#22D3EE]"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
