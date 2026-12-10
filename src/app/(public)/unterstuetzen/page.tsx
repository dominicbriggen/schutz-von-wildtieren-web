import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone, QrCode } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { ProseText } from "@/components/site/prose-text";
import { CopyButton } from "@/components/site/copy-button";
import { getKontakt, getSpenden } from "@/lib/content";
import { BANK_DETAILS, renderDonationQrSvg } from "@/lib/qr-bill";

export const metadata: Metadata = {
  title: "Unterstützen",
  description:
    "Unterstützen Sie den Schutz von Wildtieren mit einer Spende – gemeinnützig, steuerbefreit und transparent. Per Banküberweisung oder QR-Code mit TWINT.",
  alternates: { canonical: "/unterstuetzen" },
};

export default async function UnterstuetzenPage() {
  const [spenden, kontakt] = await Promise.all([getSpenden(), getKontakt()]);

  if (!spenden) {
    return (
      <>
        <PageHero title="Unterstützen" />
        <p className="mx-auto max-w-3xl px-4 py-16 text-muted-foreground">
          Die Angaben werden derzeit überarbeitet.
        </p>
      </>
    );
  }

  const qrSvg = renderDonationQrSvg();

  return (
    <>
      <PageHero eyebrow="Mithelfen" title="Unterstützen" lead={spenden.title} />

      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:px-8">
        <div>
          <ProseText text={spenden.text} />

          <div className="mt-6 flex flex-wrap gap-2">
            {spenden.amounts.map((amount) => (
              <span
                key={amount}
                className="rounded-full border border-border/70 bg-card px-4 py-1.5 text-sm font-semibold text-foreground shadow-card"
              >
                {amount} CHF
              </span>
            ))}
            <span className="rounded-full border border-dashed border-border px-4 py-1.5 text-sm text-muted-foreground">
              Frei wählbar
            </span>
          </div>

          {/* Spendenfunktion: Banküberweisung + Schweizer QR-Code (TWINT-tauglich) */}
          <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6 shadow-card sm:p-7">
            <h2 className="text-lg font-semibold text-foreground">Jetzt spenden</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Überweisen Sie einen frei wählbaren Betrag per Banküberweisung oder
              scannen Sie den QR-Code mit <strong className="font-medium text-foreground">TWINT</strong> oder
              Ihrer Banking-App. Betrag und Mitteilung geben Sie dabei selbst ein.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-start">
              {/* QR-Code */}
              <figure className="mx-auto w-44 sm:mx-0">
                <div
                  className="rounded-xl border border-border/70 bg-white p-3 [&>svg]:h-auto [&>svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
                <figcaption className="mt-2 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                  <QrCode className="size-3.5" aria-hidden="true" />
                  Mit TWINT oder Banking-App scannen
                </figcaption>
              </figure>

              {/* Bankverbindung */}
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    IBAN
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-base font-semibold text-foreground">
                      {BANK_DETAILS.iban}
                    </span>
                    <CopyButton value={BANK_DETAILS.iban.replace(/\s+/g, "")} label="IBAN kopieren" />
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Empfänger
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {BANK_DETAILS.name}
                    <br />
                    {BANK_DETAILS.strasse}, {BANK_DETAILS.plzOrt}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-6 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
              Für eine Spendenbestätigung geben Sie bei der Überweisung bitte
              Ihren Namen und Ihre Adresse als Mitteilung an. Der Verein ist
              gemeinnützig anerkannt – Spenden sind steuerlich abzugsfähig.
            </p>
          </div>

          {kontakt && (
            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span>Fragen zu Ihrer Spende?</span>
              <a
                href={`mailto:${kontakt.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4"
              >
                <Mail className="size-4" aria-hidden="true" />
                {kontakt.email}
              </a>
              {kontakt.telefon && (
                <a
                  href={`tel:${kontakt.telefon.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {kontakt.telefon}
                </a>
              )}
            </p>
          )}
        </div>

        {spenden.hero_image_url && (
          <figure className="lg:self-start">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-muted shadow-sm">
              <Image
                src={spenden.hero_image_url}
                alt={spenden.hero_image_note ?? "Aufbau wildtierschonender Weidezäune"}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            {spenden.hero_image_note && (
              <figcaption className="mt-2 text-sm text-muted-foreground">
                {spenden.hero_image_note}
              </figcaption>
            )}
          </figure>
        )}
      </section>
    </>
  );
}
