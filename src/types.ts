export type Unit = "words" | "sentences" | "paragraphs" | "chars";
export type SpecialKind =
  | "title"
  | "list"
  | "name"
  | "email"
  | "phone"
  | "url"
  | "address"
  | "date"
  | "number";

export type Spec = { unit: Unit; n: number } | { unit: "special"; kind: SpecialKind };

export interface Settings {
  /** Mit „Lorem ipsum dolor sit amet…“ beginnen */
  classicStart: boolean;
  /** Vorhandenen Feldinhalt ersetzen statt an Cursor einfügen */
  replace: boolean;
  /** maxlength des Feldes beachten */
  respectMaxLength: boolean;
  /** Passende Daten für E-Mail-/URL-/Tel-/Zahl-Felder */
  smartTypes: boolean;
  /** Rich-Text: Absätze als <p>, Listen als <ul> */
  richHtml: boolean;
}

/** Wird an das injizierte Skript übergeben (muss JSON-serialisierbar sein). */
export interface Payload {
  text: string;
  html: string | null;
  typed: { email: string; url: string; tel: string; number: string };
  settings: Settings;
  /** true = nur einfügen, wenn das Dokument den Fokus hat (Shortcut). */
  requireFocus: boolean;
  /** menus.targetElementId (Kontextmenü) */
  targetId: number | null;
}

export type InsertResult = "inserted" | "no-field" | "no-focus";
