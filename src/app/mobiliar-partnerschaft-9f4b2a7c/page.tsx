import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BeratungForm } from "./beratung-form";

// Private, eigenständige Partnerseite (ausserhalb des (public)-Layouts, daher
// ohne Site-Kopf-/Fusszeile). Nur über diesen nicht erratbaren Pfad erreichbar,
// nicht in Navigation/Sitemap, noindex.
export const metadata: Metadata = {
  title: "Partnerschaft mit die Mobiliar",
  description:
    "Versichern und Wildtiere schützen – die Partnerschaft zwischen der Mobiliar und dem Verein Schutz von Wildtieren.",
  robots: { index: false, follow: false },
};

const MOBILIAR_RED = "#DA2323";
const HERO_IMG =
  "https://rfxinyirkhiyhnffbecx.supabase.co/storage/v1/object/public/media/hero/hero-reh-wiese.jpg";

const VORTEILE = [
  {
    title: "Persönliche Beratung",
    text: "Erfahrene Beraterinnen und Berater der Mobiliar aus Ihrer Region – unverbindlich.",
  },
  {
    title: "Sonderkonditionen",
    text: "Exklusive Konditionen auf ausgewählte Versicherungen der Mobiliar.",
  },
  {
    title: "Wildtiere schützen",
    text: "Jeder Abschluss unterstützt direkt den Schweizer Wildtierschutz.",
  },
];

const SCHRITTE = [
  { title: "Anfrage senden", text: "Kurzes Formular ausfüllen – in zwei Minuten erledigt." },
  {
    title: "Beratungsgespräch",
    text: "Die Mobiliar meldet sich und vereinbart einen kostenlosen, unverbindlichen Termin.",
  },
  {
    title: "Profitieren & Gutes tun",
    text: "Bei einem Abschluss profitieren Sie – und unterstützen den Wildtierschutz.",
  },
];

export default function MobiliarPartnerPage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* ── Hero: links rot (Mobiliar), rechts Bild ──────────── */}
      <section className="grid lg:grid-cols-2">
        {/* Linke Hälfte – Mobiliar-Rot */}
        <div
          className="flex flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 lg:min-h-[640px] lg:px-14 lg:py-20"
          style={{ backgroundColor: MOBILIAR_RED }}
        >
          <Image
            src="/brand/mobiliar.svg"
            alt="die Mobiliar"
            width={240}
            height={81}
            className="h-11 w-auto sm:h-14"
            priority
          />

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Offizielle Partnerschaft
          </p>
          <h1 className="mt-4 text-[1.6rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-[2.35rem]">
            Versichern – und Wildtiere schützen.
          </h1>
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-white/90 sm:text-base">
            Sie profitieren von persönlicher Beratung und attraktiven
            Sonderkonditionen der Mobiliar – und unterstützen zugleich den
            Schweizer Wildtierschutz.
          </p>

          <div className="mt-9">
            <Link
              href="#anfrage"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-7 text-[0.95rem] font-semibold text-neutral-900 shadow-sm transition hover:bg-white/90"
              style={{ color: MOBILIAR_RED }}
            >
              Beratungstermin anfragen
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-3 border-t border-white/20 pt-6">
            <span className="inline-flex items-center justify-center rounded-xl bg-white p-1.5">
              <Image
                src="/logo.png"
                alt="Verein Schutz von Wildtieren"
                width={36}
                height={36}
                className="size-8 object-contain"
              />
            </span>
            <div className="leading-tight text-white">
              <p className="text-[0.7rem] uppercase tracking-[0.15em] text-white/70">
                In Partnerschaft mit
              </p>
              <p className="text-sm font-semibold">Verein Schutz von Wildtieren</p>
            </div>
          </div>
        </div>

        {/* Rechte Hälfte – Hero-Bild */}
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[640px]">
          <Image
            src={HERO_IMG}
            alt="Reh mit Kitz auf einer blühenden Sommerwiese"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
          <span className="absolute bottom-2.5 right-3 rounded bg-black/30 px-1.5 py-0.5 text-[11px] text-white/80">
            Foto: Maria Argiroudaki / Pexels
          </span>
        </div>
      </section>

      {/* ── Vorteile ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {VORTEILE.map(({ title, text }) => (
            <div key={title}>
              <div className="h-px w-8 bg-brand/40" />
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-neutral-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── So einfach geht's ────────────────────────────────── */}
      <section className="mx-auto max-w-6xl border-t border-neutral-200 px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          In drei Schritten
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-[2rem]">
          So einfach geht&rsquo;s
        </h2>
        <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {SCHRITTE.map(({ title, text }, i) => (
            <li key={title}>
              <span className="text-sm font-semibold text-brand">0{i + 1}</span>
              <div className="mt-3 h-px w-8 bg-brand/40" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-neutral-900">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Projekte (Button statt Erklärungen) ──────────────── */}
      <section className="mx-auto max-w-6xl border-t border-neutral-200 px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-base leading-relaxed text-neutral-600">
            Förderbeiträge aus der Partnerschaft fliessen in konkrete, belegte
            Projekte – nachvollziehbar und transparent.
          </p>
          <Link
            href="/projekte"
            className={cn(
              buttonVariants({ variant: "brand-outline", size: "lg" }),
              "w-full justify-between sm:w-auto sm:justify-center"
            )}
          >
            Folgende Projekte werden durch Sie und mit der Mobiliar unterstützt
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── Formular ─────────────────────────────────────────── */}
      <section id="anfrage" className="scroll-mt-10 border-t border-neutral-200">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-9 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Unverbindlich
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-[2rem]">
              Beratungstermin anfragen
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-600">
              Die Mobiliar meldet sich bei Ihnen für ein kostenloses,
              unverbindliches Beratungsgespräch. Es entstehen keine Kosten und
              keine Verpflichtung.
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-neutral-200 p-6 shadow-sm sm:p-9">
            <BeratungForm />
          </div>

          <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-neutral-500">
            Die Versicherungsberatung und der Vertragsabschluss erfolgen
            ausschliesslich durch die Mobiliar. Der Verein Schutz von Wildtieren
            vermittelt den Kontakt und erhält bei einem Abschluss einen Beitrag
            zugunsten des Wildtierschutzes.
          </p>
        </div>
      </section>

      {/* ── Minimaler Footer ─────────────────────────────────── */}
      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} Verein Schutz von Wildtieren</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/impressum" className="hover:text-neutral-900">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-neutral-900">
              Datenschutz
            </Link>
            <Link href="/" className="hover:text-neutral-900">
              schutz-von-wildtieren.ch
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
