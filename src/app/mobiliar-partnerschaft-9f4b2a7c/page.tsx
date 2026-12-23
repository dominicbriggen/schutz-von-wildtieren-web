import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { BeratungForm } from "./beratung-form";

// Private, eigenständige Partnerseite. Nur über diesen nicht erratbaren Pfad
// erreichbar, nicht in Navigation/Sitemap, noindex.
export const metadata: Metadata = {
  title: "Partnerschaft mit die Mobiliar",
  description:
    "Versichern und Wildtiere schützen – die Partnerschaft zwischen der Mobiliar und dem Verein Schutz von Wildtieren.",
  robots: { index: false, follow: false },
};

const MOBILIAR_RED = "#DA2323";
const DARK_GREEN = "#1d3a2e";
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

// Hohe, handgezeichnet wirkende Gräser – verschiedene Längen, blasse Linien.
// [baseX, Höhe, Biegung]
const BLADES: [number, number, number][] = [
  [8, 470, 14], [14, 400, -10], [6, 330, -18], [20, 445, 18], [18, 360, 8],
  [28, 300, -14], [26, 425, 12], [36, 350, 20], [40, 262, -10], [34, 470, -6],
  [48, 335, 16], [52, 242, 8], [60, 405, -12], [64, 300, 14], [72, 222, -8],
  [78, 352, 10], [88, 262, -12], [96, 192, 8], [104, 300, -10], [116, 232, 12],
  [130, 182, -8], [146, 212, 10],
];
const H = 520;
function bladePath([x, h, bend]: [number, number, number]) {
  return `M${x} ${H} C${x + bend * 0.15} ${H - h * 0.4} ${x + bend * 0.7} ${H - h * 0.78} ${x + bend} ${H - h}`;
}
function MeadowGrass({ className }: { className?: string }) {
  const seedTips = [BLADES[0], BLADES[9], BLADES[12]];
  return (
    <svg
      viewBox="0 0 160 520"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={className}
    >
      <g stroke="currentColor" strokeWidth={2} strokeLinecap="round">
        {BLADES.map((b, i) => (
          <path key={i} d={bladePath(b)} vectorEffect="non-scaling-stroke" />
        ))}
        {seedTips.map(([x, h, bend], i) => {
          const tx = x + bend;
          const ty = H - h;
          return (
            <path
              key={`s${i}`}
              d={`M${tx} ${ty} l-5 -8 M${tx} ${ty} l5 -9 M${tx} ${ty} l0 -11`}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </g>
    </svg>
  );
}

export default function MobiliarPartnerPage() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <style>{`
        @keyframes muRevealUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
        .mu-reveal { animation: muRevealUp 0.7s ease both; }
        @supports (animation-timeline: view()) {
          .mu-reveal { animation-timeline: view(); animation-range: entry 0% cover 22%; }
        }
        @media (prefers-reduced-motion: reduce) { .mu-reveal { animation: none; } }
      `}</style>

      <SiteHeader />

      {/* ── Hero: links rot (Mobiliar), rechts Bild ──────────── */}
      <section className="grid lg:grid-cols-2">
        <div
          className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[640px] lg:px-14 lg:py-20"
          style={{ backgroundColor: MOBILIAR_RED }}
        >
          <Image
            src="/brand/mobiliar-wortmarke.svg"
            alt="die Mobiliar"
            width={285}
            height={45}
            className="h-9 w-auto self-start sm:h-11"
            priority
          />

          <h1 className="mt-10 text-[1.9rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[2.75rem]">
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

        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[640px]">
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

      {/* ── Vorteile – dunkelgrüne Karten ────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
        <h2 className="text-[1.75rem] font-bold tracking-tight text-neutral-900 sm:text-[2.25rem]">
          Ihre Vorteile
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {VORTEILE.map(({ title, text }) => (
            <div
              key={title}
              className="mu-reveal group relative overflow-hidden p-8 text-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              style={{ backgroundColor: DARK_GREEN }}
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 text-[0.95rem] font-light leading-relaxed text-white/75">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── So einfach geht's – Zeitstrahl ───────────────────── */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <h2 className="text-[1.75rem] font-bold tracking-tight text-neutral-900 sm:text-[2.25rem]">
          So einfach geht&rsquo;s
        </h2>
        <ol className="relative mt-16 grid gap-12 sm:grid-cols-3">
          <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-neutral-200 sm:block" />
          {SCHRITTE.map(({ title, text }, i) => (
            <li key={title} className="mu-reveal relative text-center">
              <span
                className="mx-auto flex size-14 items-center justify-center text-lg font-semibold text-white ring-8 ring-white transition-transform duration-300 hover:scale-105"
                style={{ backgroundColor: DARK_GREEN }}
              >
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-neutral-900">
                {title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-[0.95rem] font-light leading-relaxed text-neutral-600">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Projekte (Button) ────────────────────────────────── */}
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

      {/* ── Formular – dunkelgrün, eckige Karte, hohe Gräser ──── */}
      <section
        id="anfrage"
        className="relative scroll-mt-10 overflow-hidden"
        style={{ backgroundColor: DARK_GREEN }}
      >
        <MeadowGrass className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 text-[#6f9e7b] opacity-50 lg:block xl:w-36" />
        <MeadowGrass className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 -scale-x-100 text-[#6f9e7b] opacity-50 lg:block xl:w-36" />

        <div className="relative z-10 mx-auto max-w-2xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-[1.75rem] font-bold tracking-tight text-white sm:text-[2.25rem]">
              Beratungstermin anfragen
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[0.95rem] font-light leading-relaxed text-white/75">
              Die Mobiliar meldet sich bei Ihnen für ein kostenloses,
              unverbindliches Beratungsgespräch. Es entstehen keine Kosten und
              keine Verpflichtung.
            </p>
          </div>

          <div className="bg-white p-6 shadow-2xl sm:p-10">
            <BeratungForm />
          </div>

          <p className="mx-auto mt-10 max-w-xl text-center text-xs font-light leading-relaxed text-white/60">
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
