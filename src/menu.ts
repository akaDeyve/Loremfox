import type { Settings, SpecialKind, Spec, Unit } from "./types";

const CONTEXTS: browser.menus.ContextType[] = ["editable", "page", "selection", "link", "image", "frame"];

export const ROOT = "lorem";
export const REPEAT = "repeat";
const GEN = "gen:";
const OPT = "opt:";

const UNIT_LABEL: Record<Unit, [string, string]> = {
  words: ["Wort", "Wörter"],
  sentences: ["Satz", "Sätze"],
  paragraphs: ["Absatz", "Absätze"],
  chars: ["Zeichen", "Zeichen"],
};

const SPECIAL_LABEL: Record<SpecialKind, string> = {
  title: "Überschrift",
  list: "Aufzählung",
  name: "Name",
  email: "E-Mail",
  phone: "Telefon",
  url: "URL",
  address: "Adresse",
  date: "Datum",
  number: "Zahl",
};

const SUBMENUS: { unit: Unit; title: string; values: number[] }[] = [
  { unit: "words", title: "&Wörter", values: [1, 3, 5, 10, 25, 50, 100] },
  { unit: "sentences", title: "&Sätze", values: [2, 3, 5, 10] },
  { unit: "paragraphs", title: "&Absätze", values: [2, 3, 5, 10] },
  { unit: "chars", title: "&Zeichen (exakt)", values: [10, 50, 100, 255, 500, 1000, 5000] },
];

const OPTIONS: { key: keyof Settings; title: string }[] = [
  { key: "classicStart", title: "Mit „Lorem ipsum dolor sit amet…“ beginnen" },
  { key: "replace", title: "Feldinhalt ersetzen" },
  { key: "respectMaxLength", title: "maxlength des Feldes beachten" },
  { key: "smartTypes", title: "Passende Daten für E-Mail-/URL-/Tel-/Zahl-Felder" },
  { key: "richHtml", title: "Rich-Text: Absätze als <p>, Listen als <ul>" },
];

export function specLabel(spec: Spec): string {
  if (spec.unit === "special") return SPECIAL_LABEL[spec.kind];
  const [one, many] = UNIT_LABEL[spec.unit];
  return `${spec.n} ${spec.n === 1 ? one : many}`;
}

const specId = (spec: Spec) =>
  GEN + (spec.unit === "special" ? `special:${spec.kind}` : `${spec.unit}:${spec.n}`);

export function parseSpec(id: string | number): Spec | null {
  if (typeof id !== "string" || !id.startsWith(GEN)) return null;
  const [unit, val] = id.slice(GEN.length).split(":");
  if (unit === "special") return val in SPECIAL_LABEL ? { unit, kind: val as SpecialKind } : null;
  const n = Number(val);
  return unit in UNIT_LABEL && n > 0 ? { unit: unit as Unit, n } : null;
}

export function parseOption(id: string | number): keyof Settings | null {
  if (typeof id !== "string" || !id.startsWith(OPT)) return null;
  const key = id.slice(OPT.length);
  return OPTIONS.some((o) => o.key === key) ? (key as keyof Settings) : null;
}

export const repeatTitle = (last: Spec) => `Wieder&holen: ${specLabel(last)}\tAlt+I`;
export const rootTitle = (editable: boolean) => (editable ? "Lorem Ipsum einfügen" : "Lorem Ipsum kopieren");

export async function buildMenus(settings: Settings, last: Spec): Promise<void> {
  await browser.menus.removeAll();
  const add = (p: browser.menus._CreateCreateProperties) => browser.menus.create({ contexts: CONTEXTS, ...p });
  const sep = (parentId: string) => add({ type: "separator", parentId });

  add({ id: ROOT, title: rootTitle(true), icons: { "16": "icons/icon.svg" } });

  add({ id: REPEAT, parentId: ROOT, title: repeatTitle(last) });
  sep(ROOT);
  add({ id: specId({ unit: "sentences", n: 1 }), parentId: ROOT, title: "1 Sa&tz" });
  add({ id: specId({ unit: "paragraphs", n: 1 }), parentId: ROOT, title: "1 Absat&z" });
  sep(ROOT);

  for (const sm of SUBMENUS) {
    const parentId = `sub:${sm.unit}`;
    add({ id: parentId, parentId: ROOT, title: sm.title });
    for (const n of sm.values) {
      add({ id: specId({ unit: sm.unit, n }), parentId, title: specLabel({ unit: sm.unit, n }) });
    }
  }

  add({ id: "sub:special", parentId: ROOT, title: "&Testdaten" });
  (Object.keys(SPECIAL_LABEL) as SpecialKind[]).forEach((kind, i) => {
    if (i === 2) sep("sub:special"); // Text-Bausteine | Formular-Daten
    add({ id: specId({ unit: "special", kind }), parentId: "sub:special", title: SPECIAL_LABEL[kind] });
  });

  sep(ROOT);
  add({ id: "sub:opts", parentId: ROOT, title: "&Einstellungen" });
  for (const o of OPTIONS) {
    add({ id: OPT + o.key, parentId: "sub:opts", type: "checkbox", checked: settings[o.key], title: o.title });
  }
}
