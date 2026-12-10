"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
};

/**
 * Kleiner Button, der einen Textwert (z. B. die IBAN) in die Zwischenablage
 * kopiert und kurz eine Bestätigung zeigt. Bewusst datensparsam – keine
 * externen Abhängigkeiten, kein Tracking.
 */
export function CopyButton({ value, label = "Kopieren", className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Zwischenablage nicht verfügbar – dann bleibt der Wert sichtbar zum
      // manuellen Markieren. Kein harter Fehler für die Nutzerin/den Nutzer.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Kopiert" : `${label}: ${value}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-brand" aria-hidden="true" />
          Kopiert
        </>
      ) : (
        <>
          <Copy className="size-3.5" aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}
