import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import {
  getErfolgeIntro,
  getProjects,
  getProjectStats,
  getSuccessEntries,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Erfolge",
  description:
    "Konkrete Ergebnisse unserer Projekte für Schweizer Wildtiere, nach Projekt und Zeitraum.",
  alternates: { canonical: "/erfolge" },
};

export default async function ErfolgePage() {
  const [intro, entries, projects, stats] = await Promise.all([
    getErfolgeIntro(),
    getSuccessEntries(),
    getProjects(),
    getProjectStats(),
  ]);

  const byProject = new Map<string, typeof entries>();
  for (const entry of entries) {
    const key = entry.project_slug ?? "allgemein";
    if (!byProject.has(key)) byProject.set(key, []);
    byProject.get(key)!.push(entry);
  }

  // Reihenfolge der Projektgruppen folgt dem zentralen project_stats-Block –
  // derselben Quelle, die auch Start- und Projektseite ordnet. Projekte ohne
  // Kennzahl-Eintrag (und die Sammelgruppe „allgemein") erscheinen zuletzt.
  const projectOrder = new Map(
    (stats?.entries ?? []).map((e, i) => [e.slug, i])
  );
  const orderOf = (slug: string) =>
    projectOrder.get(slug) ?? Number.MAX_SAFE_INTEGER;
  const orderedGroups = Array.from(byProject.entries()).sort(
    ([a], [b]) => orderOf(a) - orderOf(b)
  );

  const projectTitle = (slug: string) =>
    projects.find((p) => p.slug === slug)?.title ?? slug;

  return (
    <>
      <PageHero
        eyebrow="Wirkung"
        title="Erfolge"
        lead="Was wir mit Ihrer Unterstützung bisher konkret erreicht haben."
      />

      {intro && intro.kantone.length > 0 && (
        <section className="border-b border-border/70 bg-muted/50 py-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-5 sm:px-6 lg:px-8">
            <p className="text-sm font-medium text-muted-foreground">
              Bereits aktiv in:
            </p>
            <div className="flex flex-wrap gap-2">
              {intro.kantone.map((kanton) => (
                <span
                  key={kanton}
                  className="rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-sm font-medium text-foreground shadow-card"
                >
                  {kanton}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
        {byProject.size === 0 ? (
          <p className="text-muted-foreground">
            Zurzeit sind keine Einträge verfügbar.
          </p>
        ) : (
          <div className="space-y-14">
            {orderedGroups.map(([slug, projectEntries]) => (
              <Reveal key={slug}>
                <h2 className="text-xl font-semibold text-primary sm:text-2xl">
                  {projectTitle(slug)}
                </h2>
                <ol className="mt-5 border-l-2 border-border pl-6">
                  {projectEntries.map((entry) => (
                    <li key={entry.id} className="relative pb-6 last:pb-0">
                      <span
                        className="absolute -left-[27px] top-1.5 size-3 rounded-full bg-brand ring-4 ring-background"
                        aria-hidden="true"
                      />
                      {entry.period_label && (
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {entry.period_label}
                        </p>
                      )}
                      <p className="mt-0.5 font-medium text-foreground">
                        {entry.value_label}
                      </p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-border/70 bg-muted/40 py-14 sm:py-16">
        <div className="mx-auto flex max-w-4xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="eyebrow text-brand">Transparenz</p>
            <h2 className="mt-2 text-lg font-semibold text-primary sm:text-xl">
              Unsere Finanzen offen gelegt
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Bilanz und Erfolgsrechnung stehen als PDF direkt zum Öffnen bereit –
              für Stiftungen und alle, die genauer hinschauen möchten.
            </p>
          </div>
          <Link
            href="/transparenz"
            className={cn(
              buttonVariants({ variant: "brand", size: "lg" }),
              "shrink-0"
            )}
          >
            Zur Transparenz
          </Link>
        </div>
      </section>
    </>
  );
}
