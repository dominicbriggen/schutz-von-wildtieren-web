"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import {
  submitMobiliarRequest,
  type MobiliarFormState,
} from "@/lib/actions/mobiliar";
import { CANTONS, CUSTOMER_TYPES, CONTACT_PREFERENCES } from "@/lib/forms/constants";
import {
  FormSection,
  FieldGrid,
  TextField,
  TextareaField,
  NativeSelectField,
  CheckboxField,
  FormError,
  SubmitButton,
} from "@/components/forms/fields";
import { SpamGuardFields } from "@/components/forms/spam-guard";

const initial: MobiliarFormState = { status: "idle" };

export function BeratungForm() {
  const [state, action, pending] = useActionState(submitMobiliarRequest, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="py-4 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Check className="size-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-primary">
          Vielen Dank – Ihre Anfrage ist eingegangen.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Die Mobiliar meldet sich in Kürze bei Ihnen, um einen Termin für ein
          kostenloses, unverbindliches Beratungsgespräch zu vereinbaren. Eine
          Bestätigung haben wir Ihnen per E-Mail gesendet.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-10" noValidate>
      <SpamGuardFields />

      <FormSection title="Ich bin …">
        <NativeSelectField
          label="In welcher Rolle melden Sie sich?"
          name="customer_type"
          required
          options={CUSTOMER_TYPES}
          placeholder="Bitte wählen"
        />
      </FormSection>

      <FormSection title="Kontaktdaten">
        <TextField
          label="Betrieb / Firma"
          name="organization"
          autoComplete="organization"
        />
        <FieldGrid>
          <TextField label="Vorname" name="first_name" required autoComplete="given-name" />
          <TextField label="Nachname" name="last_name" required autoComplete="family-name" />
        </FieldGrid>
        <FieldGrid>
          <TextField
            label="E-Mail"
            name="email"
            type="email"
            required
            inputMode="email"
            autoComplete="email"
          />
          <TextField
            label="Telefon"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
          />
        </FieldGrid>
        <TextField label="Adresse" name="address" autoComplete="street-address" />
        <FieldGrid>
          <TextField
            label="PLZ"
            name="postal_code"
            inputMode="numeric"
            autoComplete="postal-code"
          />
          <TextField label="Ort" name="city" autoComplete="address-level2" />
        </FieldGrid>
        <NativeSelectField
          label="Kanton"
          name="canton"
          required
          options={CANTONS}
          placeholder="Kanton wählen"
        />
      </FormSection>

      <FormSection title="Ihr Anliegen">
        <TextareaField
          label="Wofür interessieren Sie sich?"
          name="topic"
          rows={4}
          placeholder="z. B. Betriebs-, Fahrzeug-, Hausrat- oder Gebäudeversicherung"
        />
        <NativeSelectField
          label="Wie dürfen wir Sie kontaktieren?"
          name="contact_preference"
          options={CONTACT_PREFERENCES}
          placeholder="Keine Angabe"
        />
        <TextareaField label="Weitere Bemerkungen" name="notes" rows={3} />
      </FormSection>

      <div className="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
        <p className="text-sm leading-relaxed text-neutral-600">
          Die übermittelten Angaben werden ausschliesslich zur Bearbeitung Ihrer
          Anfrage verwendet. Wie wir mit Ihren Daten umgehen, beschreibt unsere{" "}
          <Link
            href="/datenschutz"
            target="_blank"
            className="font-medium text-brand underline-offset-4 hover:underline"
          >
            Datenschutzerklärung
          </Link>
          .
        </p>
        <CheckboxField name="data_consent" required>
          Ich bestätige, dass meine Angaben gemäss der Datenschutzerklärung
          verarbeitet werden dürfen.
          <span className="text-destructive"> *</span>
        </CheckboxField>
      </div>

      <div className="space-y-4">
        <FormError message={state.message} />
        <SubmitButton label="Anfrage absenden" pending={pending} />
      </div>
    </form>
  );
}
