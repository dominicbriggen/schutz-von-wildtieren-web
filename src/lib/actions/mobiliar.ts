"use server";

import { createClient } from "@/lib/supabase/server";
import { mobiliarSchema } from "@/lib/forms/schemas";
import {
  checkRateLimit,
  isHoneypotTripped,
  isTooFast,
} from "@/lib/forms/anti-spam";
import { sendMobiliarEmails } from "@/lib/email/notifications";

export type MobiliarFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const SUCCESS: MobiliarFormState = { status: "success" };
const GENERIC_ERROR: MobiliarFormState = {
  status: "error",
  message:
    "Ihre Anfrage konnte aus technischen Gründen nicht übermittelt werden. Bitte versuchen Sie es später erneut.",
};

// Consultation request from the (private) Mobiliar partnership page. Same trust
// and anti-spam model as the /mitmachen forms: honeypot + timing + rate-limit,
// required data consent, Zod validation, DB insert has priority over e-mail.
export async function submitMobiliarRequest(
  _prev: MobiliarFormState,
  fd: FormData
): Promise<MobiliarFormState> {
  // A tripped honeypot / impossibly fast submit looks like success to the bot
  // but is never stored.
  if (isHoneypotTripped(fd) || isTooFast(fd)) return SUCCESS;

  if (!(await checkRateLimit("mobiliar"))) {
    return {
      status: "error",
      message:
        "Es wurden in kurzer Zeit zu viele Übermittlungen gesendet. Bitte versuchen Sie es in einigen Minuten erneut.",
    };
  }

  if (fd.get("data_consent") !== "on") {
    return {
      status: "error",
      message:
        "Bitte bestätigen Sie, dass Ihre Angaben gemäss unserer Datenschutzerklärung verarbeitet werden dürfen.",
    };
  }

  const parsed = mobiliarSchema.safeParse({
    customer_type: fd.get("customer_type"),
    organization: fd.get("organization"),
    first_name: fd.get("first_name"),
    last_name: fd.get("last_name"),
    email: fd.get("email"),
    phone: fd.get("phone"),
    address: fd.get("address"),
    postal_code: fd.get("postal_code"),
    city: fd.get("city"),
    canton: fd.get("canton"),
    topic: fd.get("topic"),
    contact_preference: fd.get("contact_preference"),
    notes: fd.get("notes"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Bitte prüfen Sie Ihre Angaben und ergänzen Sie die Pflichtfelder.",
    };
  }

  const supabase = await createClient();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const { error } = await supabase
    .from("mobiliar_requests")
    .insert({ ...parsed.data, id, created_at: createdAt });
  if (error) return GENERIC_ERROR;

  // Storage has priority: a failing e-mail must never lose a saved request.
  try {
    await sendMobiliarEmails(parsed.data, id, createdAt);
  } catch (e) {
    console.error("[mobiliar] Benachrichtigung fehlgeschlagen", e);
  }
  return SUCCESS;
}
