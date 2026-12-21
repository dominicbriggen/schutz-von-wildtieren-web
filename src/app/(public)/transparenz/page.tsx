import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Transparenz & Finanzen",
  description:
    "Finanzielle Transparenz des Vereins Schutz von Wildtieren: Bilanz und Erfolgsrechnung zum direkten Öffnen.",
  alternates: { canonical: "/transparenz" },
};

// Jahresrechnungen zum direkten Öffnen. Neue Jahrgänge einfach oben ergänzen;
// die PDF-Datei dazu unter /public ablegen.
const REPORTS = [
  {
    year: "2025",
    title: "Bilanz & Erfolgsrechnung 2025",
    description:
      "Jahresrechnung des Vereins für das Geschäftsjahr 2025 – Bilanz per 31.12.2025 und Erfolgsrechnung.",
    href: "/jahresrechnung-2025.pdf",
  },
] as const;

export default function TransparenzPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparenz"
        title="Transparenz & Finanzen"
        lead="Als gemeinnütziger Verein legen wir offen, wie wir mit den uns anvertrauten Mitteln umgehen. Unsere Jahresrechnungen stehen hier direkt zum Öffnen bereit."
      />

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="space-y-8">
          <p className="text-base leading-relaxed text-muted-foreground">
            Spenden und Beiträge fliessen direkt in unsere Projekte für Schweizer
            Wildtiere und ihre Lebensräume. Der Verein arbeitet ehrenamtlich und
            ohne Lohnaufwand. Stiftungen und weitere Förderpartner finden hier
            unsere vollständige Jahresrechnung zur Einsicht.
          </p>

          <ul className="space-y-4">
            {REPORTS.map((report) => (
              <li
                key={report.year}
                className="flex flex-col gap-5 rounded-xl border border-brand/30 bg-brand/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
              >
                <div>
                  <p className="eyebrow text-brand">Geschäftsjahr {report.year}</p>
                  <h2 className="mt-2 text-lg font-semibold text-primary sm:text-xl">
                    {report.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {report.description}
                  </p>
                </div>
                <a
                  href={report.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "brand", size: "lg" }),
                    "shrink-0"
                  )}
                >
                  <FileText className="size-4" />
                  PDF öffnen
                </a>
              </li>
            ))}
          </ul>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Fragen zu unseren Finanzen oder zu einer Zusammenarbeit?{" "}
            <Link
              href="/kontakt"
              className="font-medium text-brand underline-offset-4 hover:underline"
            >
              Kontaktieren Sie uns
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
