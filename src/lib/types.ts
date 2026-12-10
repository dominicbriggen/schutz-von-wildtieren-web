export type ContentStatus = "draft" | "published" | "hidden";

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  body: string | null;
  status: ContentStatus;
  cover_image_url: string | null;
  images: string[];
  results: string | null;
  order_index: number;
  date_label: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  body: string | null;
  status: ContentStatus;
  cover_image_url: string | null;
  order_index: number;
  date_label: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

export type SuccessEntry = {
  id: string;
  project_slug: string | null;
  title: string;
  period_label: string | null;
  value_label: string;
  order_index: number;
  status: ContentStatus;
};

export type GalleryImage = {
  id: string;
  url: string;
  alt_text: string | null;
  category: string | null;
  year: string | null;
  order_index: number;
  status: ContentStatus;
};

export type MediaItem = {
  id: string;
  storage_path: string;
  url: string;
  alt_text: string | null;
  credit: string | null;
  created_at: string;
};

export type HeroImage = {
  url: string;
  alt: string;
  credit?: string;
  /** CSS object-position (z.B. "50% 32%"), damit das Motiv beim mobilen
   *  Zuschnitt sichtbar bleibt. Fällt auf "center" zurück. */
  position?: string;
};

export type HomeHeroData = {
  headline: string;
  subline: string;
  quote: string;
  intro_title: string;
  intro_text: string;
  /** Bild der „Über uns"-Sektion auf der Startseite. Fällt auf das Cover des
   *  Biodiversitätsinseln-Projekts zurück, wenn nicht gesetzt. */
  about_image_url?: string | null;
  hero_images: HeroImage[];
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
};

export type VereinData = {
  founder_name: string;
  founder_role: string;
  founder_bio: string;
  founder_photo_url: string | null;
  founder_photo_note?: string | null;
  helpers: TeamMember[];
  goals_title: string;
  goals_text: string;
};

export type KontaktData = {
  name: string;
  strasse: string;
  ort: string;
  telefon: string | null;
  email: string;
  instagram_url: string | null;
  instagram_note?: string | null;
};

export type SpendenData = {
  title: string;
  text: string;
  amounts: number[];
  online_payment_ready: boolean;
  placeholder_note: string;
  hero_image_url: string | null;
  /** Optionale Bildunterschrift unter dem Spendenseiten-Bild. */
  hero_image_note?: string | null;
};

export type ErfolgeIntroData = {
  kantone: string[];
  hero_image_url: string | null;
};

export type FooterData = {
  vereinsname: string;
  gruendungsjahr: number;
};

/** Projektstatus zur einheitlichen Kennzeichnung (aktiv = eines der aktuellen
 *  Hauptprojekte oder laufend; pausiert / archiviert = nachrangig darstellen). */
export type ProjectStatus = "aktiv" | "pausiert" | "archiviert";

/** Zentrale Kennzahl je Projekt. Einzige Quelle der Wahrheit für die
 *  Wirkungszahlen – wird auf Startseite, Projektseiten und (später) der
 *  Seite „Wirkung" wiederverwendet. Verknüpft über `slug` mit `projects`. */
export type ProjectStat = {
  slug: string;
  /** true = eines der drei aktuellen Hauptprojekte. */
  is_main: boolean;
  status: ProjectStatus;
  /** Freitext zum Status, z. B. „Projektpause seit Dezember 2025". */
  status_label?: string;
  /** Kennzahl-Wert als Text (erlaubt Formatierung wie „18'000"). */
  metric_value?: string;
  /** Einheit, z. B. „Systeme", „Meter", „Inseln". */
  metric_unit?: string;
  /** Beschriftung, z. B. „finanzierte Systeme". */
  metric_label?: string;
  /** Stichtag, z. B. „Juli 2026". */
  as_of?: string;
  /** Zusätzliche Hinweiszeilen, z. B. „Weitere Inseln bereits finanziert". */
  notes?: string[];
};

export type ProjectStatsData = {
  entries: ProjectStat[];
};
