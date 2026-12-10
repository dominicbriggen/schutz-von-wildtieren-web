import { SwissQRCode } from "swissqrbill/svg";

/**
 * Bankverbindung für Spenden – fest im Code hinterlegt (nicht über das
 * Admin-CMS editierbar), damit die IBAN nicht versehentlich verändert werden
 * kann. Die IBAN wurde gegen die Prüfsumme (mod 97) validiert. Eine Änderung
 * ist eine bewusste Code-Änderung.
 *
 * Es handelt sich um eine normale IBAN (keine QR-IBAN), daher ist keine
 * QR-Referenz nötig und Spender können Betrag und Mitteilung frei wählen.
 */
export const BANK_DETAILS = {
  iban: "CH82 0070 0114 8080 7069 1",
  name: "Schutz von Wildtieren",
  strasse: "Eichackerstrasse 22",
  plzOrt: "8600 Dübendorf",
} as const;

let cachedSvg: string | null = null;

/**
 * Erzeugt den offiziellen Schweizer QR-Code (inkl. Schweizerkreuz) für eine
 * Spende als responsives, inline einbettbares SVG.
 *
 * Ohne `amount` und ohne `reference`: Die Spenderin bzw. der Spender wählt den
 * Betrag und die Mitteilung in der eigenen Banking-App bzw. TWINT frei.
 *
 * Das von `swissqrbill` erzeugte SVG hat eine feste Grösse in Millimetern und
 * keine `viewBox`. Für die Darstellung im Web entfernen wir die mm-Einheiten,
 * ergänzen eine `viewBox` und entfernen die feste Grösse am Wurzelelement –
 * so skaliert der Code sauber über CSS.
 */
export function renderDonationQrSvg(): string {
  if (cachedSvg) return cachedSvg;

  const raw = new SwissQRCode({
    currency: "CHF",
    creditor: {
      account: BANK_DETAILS.iban,
      name: BANK_DETAILS.name,
      address: "Eichackerstrasse",
      buildingNumber: 22,
      zip: 8600,
      city: "Dübendorf",
      country: "CH",
    },
  }).toString();

  cachedSvg = raw
    .replace(
      "<svg ",
      '<svg role="img" aria-label="Schweizer QR-Code für eine Spende an Schutz von Wildtieren" preserveAspectRatio="xMidYMid meet" viewBox="0 0 46 46" '
    )
    .replace(/\s*width="46mm"\s*height="46mm"/, "")
    .replaceAll("mm", "");

  return cachedSvg;
}
