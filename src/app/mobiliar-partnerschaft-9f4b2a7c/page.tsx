import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
    text: "Erfahrene Beraterinnen und Berater der Mobiliar aus Ihrer Region begleiten Sie – unverbindlich und ohne Druck.",
  },
  {
    title: "Sonderkonditionen",
    text: "Über die Partnerschaft erhalten Sie exklusive Konditionen auf ausgewählte Versicherungen der Mobiliar.",
  },
  {
    title: "Wildtiere schützen",
    text: "Jeder Abschluss unterstützt direkt konkrete Projekte für die Schweizer Wildtiere.",
  },
];

const SCHRITTE = [
  {
    title: "Anfrage senden",
    text: "Sie füllen das kurze Formular aus – in zwei Minuten erledigt.",
  },
  {
    title: "Beratungsgespräch",
    text: "Die Mobiliar meldet sich und vereinbart einen kostenlosen, unverbindlichen Termin.",
  },
  {
    title: "Profitieren und Gutes tun",
    text: "Bei einem Abschluss profitieren Sie – und unterstützen zugleich den Wildtierschutz.",
  },
];

// Dezente, handgezeichnet wirkende Gräser – verschiedene Längen, blasse Linien.
function MeadowGrass({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 180 C15 128 7 104 13 60" />
        <path d="M22 180 C24 138 17 110 28 72" />
        <path d="M18 180 C15 140 6 116 2 86" />
        <path d="M32 180 C35 132 28 104 37 64" />
        <path d="M30 180 C27 142 36 118 33 90" />
        <path d="M44 180 C47 136 40 108 50 76" />
        <path d="M56 180 C53 146 62 122 58 96" />
        <path d="M66 180 C69 132 62 106 72 70" />
        <path d="M80 180 C78 148 86 126 82 100" />
        <path d="M94 180 C97 142 90 118 99 92" />
        <path d="M110 180 C108 152 116 132 112 108" />
        <path d="M128 180 C131 150 124 130 133 110" />
        <path d="M148 180 C146 156 153 140 150 120" />
        <path d="M170 180 C173 158 167 144 175 128" />
        {/* Samenstände / Rispen */}
        <path d="M13 60 l-5 -7 M13 60 l5 -8 M13 60 l0 -10" />
        <path d="M58 96 l-5 -6 M58 96 l4 -7 M58 96 l-1 -9" />
        <path d="M99 92 l-4 -6 M99 92 l5 -6" />
      </g>
    </svg>
  );
}

export default function MobiliarPartnerPage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* ── Hero: links rot (Mobiliar), rechts Bild ──────────── */}
      <section className="grid lg:grid-cols-2">
        {/* Linke Hälfte – Mobiliar-Rot */}
        <div
          className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[660px] lg:px-16 lg:py-24"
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

          <h1 className="mt-12 text-[1.75rem] font-normal leading-[1.12] tracking-tight text-white sm:text-[2.6rem]">
            Versichern – und Wildtiere schützen.
          </h1>
          <p className="mt-6 max-w-md text-[0.95rem] font-light leading-relaxed text-white/90 sm:text-base">
            Sie profitieren von persönlicher Beratung und attraktiven
            Sonderkonditionen der Mobiliar – und unterstützen zugleich den
            Schweizer Wildtierschutz.
          </p>

          <div className="mt-10">
            <Link
              href="#anfrage"
              className="inline-flex h-12 items-center justify-center bg-white px-8 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition hover:bg-white/90"
              style={{ color: MOBILIAR_RED }}
            >
              Beratungstermin anfragen
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-3 border-t border-white/20 pt-6">
            <Image
              src="/brand/svw-badge-hirsch-weiss.png"
              alt="Verein Schutz von Wildtieren"
              width={44}
              height={44}
              className="size-11 object-contain"
            />
            <p className="text-sm font-medium text-white">
              Verein Schutz von Wildtieren
            </p>
          </div>
        </div>

        {/* Rechte Hälfte – Hero-Bild */}
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[660px]">
          <Image
            src={HERO_IMG}
            alt="Reh mit Kitz auf einer blühenden Sommerwiese"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
          <span className="absolute bottom-2.5 right-3 px-1.5 py-0.5 text-[11px] text-white/70">
            Foto: Maria Argiroudaki / Pexels
          </span>
        </div>
      </section>

      {/* ── Vorteile ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid gap-x-10 gap-y-14 border-t border-neutral-200 pt-14 sm:grid-cols-3">
          {VORTEILE.map(({ title, text }) => (
            <div key={title}>
              <h3 className="text-xl font-normal tracking-tight text-neutral-900">
                {title}
              </h3>
              <p className="mt-3 text-[0.95rem] font-light leading-relaxed text-neutral-600">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── So einfach geht's ────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <h2 className="text-[1.75rem] font-normal tracking-tight text-neutral-900 sm:text-[2.25rem]">
          So einfach geht&rsquo;s
        </h2>
        <ol className="mt-12 grid gap-x-10 gap-y-14 border-t border-neutral-200 pt-14 sm:grid-cols-3">
          {SCHRITTE.map(({ title, text }, i) => (
            <li key={title}>
              <span className="text-sm font-light tracking-widest text-neutral-400">
                0{i + 1}
              </span>
              <h3 className="mt-4 text-xl font-normal tracking-tight text-neutral-900">
                {title}
              </h3>
              <p className="mt-3 text-[0.95rem] font-light leading-relaxed text-neutral-600">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Projekte (Button statt Erklärungen) ──────────────── */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="flex flex-col items-start gap-8 border-t border-neutral-200 pt-14 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-base font-light leading-relaxed text-neutral-600">
            Förderbeiträge aus der Partnerschaft fliessen in konkrete, belegte
            Projekte – nachvollziehbar und transparent.
          </p>
          <Link
            href="/projekte"
            className="inline-flex h-12 w-full items-center justify-center gap-3 border border-neutral-300 px-8 text-[0.95rem] font-medium text-neutral-900 transition hover:border-neutral-900 sm:w-auto"
          >
            Folgende Projekte werden durch Sie und mit der Mobiliar unterstützt
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── Formular ─────────────────────────────────────────── */}
      <section
        id="anfrage"
        className="relative scroll-mt-10 overflow-hidden border-t border-neutral-200 bg-neutral-50/60"
      >
        <MeadowGrass className="pointer-events-none absolute bottom-0 left-0 hidden w-40 text-[#9db596] opacity-60 lg:block xl:w-52" />
        <MeadowGrass className="pointer-events-none absolute bottom-0 right-0 hidden w-40 -scale-x-100 text-[#9db596] opacity-60 lg:block xl:w-52" />
        <div className="relative z-10 mx-auto max-w-2xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-[1.75rem] font-normal tracking-tight text-neutral-900 sm:text-[2.25rem]">
              Beratungstermin anfragen
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[0.95rem] font-light leading-relaxed text-neutral-600">
              Die Mobiliar meldet sich bei Ihnen für ein kostenloses,
              unverbindliches Beratungsgespräch. Es entstehen keine Kosten und
              keine Verpflichtung.
            </p>
          </div>

          <BeratungForm />

          <p className="mx-auto mt-10 max-w-xl text-center text-xs font-light leading-relaxed text-neutral-500">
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
