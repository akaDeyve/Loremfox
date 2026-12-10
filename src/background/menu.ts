import { t, type MessageKey } from "../shared/i18n";
import type { Settings, SpecialKind, Spec, Unit } from "../shared/types";

const CONTEXTS: browser.menus.ContextType[] = ["editable", "page", "selection", "link", "image", "frame"];

export const ROOT = "lorem";
export const REPEAT = "repeat";
const GEN = "gen:";
const OPT = "opt:";

/** Singular/Plural je Einheit (Texte aus _locales) */
const UNIT_LABEL: Record<Unit, [MessageKey, MessageKey]> = {
  words: ["unitWord", "unitWords"],
  sentences: ["unitSentence", "unitSentences"],
  paragraphs: ["unitParagraph", "unitParagraphs"],
  chars: ["unitChar", "unitChars"],
};

const SPECIAL_LABEL: Record<SpecialKind, MessageKey> = {
  title: "specialTitle",
  list: "specialList",
  name: "specialName",
  email: "specialEmail",
  phone: "specialPhone",
  url: "specialUrl",
  address: "specialAddress",
  date: "specialDate",
  number: "specialNumber",
};

const SUBMENUS: { unit: Unit; title: MessageKey; values: number[] }[] = [
  { unit: "words", title: "menuWords", values: [1, 3, 5, 10, 25, 50, 100] },
  { unit: "sentences", title: "menuSentences", values: [2, 3, 5, 10] },
  { unit: "paragraphs", title: "menuParagraphs", values: [2, 3, 5, 10] },
  { unit: "chars", title: "menuChars", values: [10, 50, 100, 255, 500, 1000, 5000] },
];

const OPTIONS: { key: keyof Settings; title: MessageKey }[] = [
  { key: "classicStart", title: "optClassicStart" },
  { key: "replace", title: "optReplace" },
  { key: "respectMaxLength", title: "optRespectMaxLength" },
  { key: "smartTypes", title: "optSmartTypes" },
  { key: "richHtml", title: "optRichHtml" },
];

export function specLabel(spec: Spec): string {
  if (spec.unit === "special") return t(SPECIAL_LABEL[spec.kind]);
  const [one, many] = UNIT_LABEL[spec.unit];
  return `${spec.n} ${t(spec.n === 1 ? one : many)}`;
}

const specId = (spec: Spec) =>
  GEN + (spec.unit === "special" ? `special:${spec.kind}` : `${spec.unit}:${spec.n}`);

export function parseSpec(id: string | number): Spec | null {
  if (typeof id !== "string" || !id.startsWith(GEN)) return null;
  const [unit = "", val = ""] = id.slice(GEN.length).split(":");
  if (unit === "special") return val in SPECIAL_LABEL ? { unit, kind: val as SpecialKind } : null;
  const n = Number(val);
  return unit in UNIT_LABEL && n > 0 ? { unit: unit as Unit, n } : null;
}

export function parseOption(id: string | number): keyof Settings | null {
  if (typeof id !== "string" || !id.startsWith(OPT)) return null;
  const key = id.slice(OPT.length);
  return OPTIONS.some((o) => o.key === key) ? (key as keyof Settings) : null;
}

export const repeatTitle = (last: Spec) => `${t("menuRepeat", specLabel(last))}\tAlt+I`;
export const rootTitle = (editable: boolean) => t(editable ? "menuInsert" : "menuCopy");

export async function buildMenus(settings: Settings, last: Spec): Promise<void> {
  await browser.menus.removeAll();
  const add = (p: browser.menus._CreateCreateProperties) => browser.menus.create({ contexts: CONTEXTS, ...p });
  const sep = (parentId: string) => add({ type: "separator", parentId });

  add({ id: ROOT, title: rootTitle(true), icons: { "16": "icons/icon-16.png", "32": "icons/icon-32.png" } });

  add({ id: REPEAT, parentId: ROOT, title: repeatTitle(last) });
  sep(ROOT);
  add({ id: specId({ unit: "sentences", n: 1 }), parentId: ROOT, title: t("menuOneSentence") });
  add({ id: specId({ unit: "paragraphs", n: 1 }), parentId: ROOT, title: t("menuOneParagraph") });
  sep(ROOT);

  for (const sm of SUBMENUS) {
    const parentId = `sub:${sm.unit}`;
    add({ id: parentId, parentId: ROOT, title: t(sm.title) });
    for (const n of sm.values) {
      add({ id: specId({ unit: sm.unit, n }), parentId, title: specLabel({ unit: sm.unit, n }) });
    }
  }

  add({ id: "sub:special", parentId: ROOT, title: t("menuTestData") });
  (Object.keys(SPECIAL_LABEL) as SpecialKind[]).forEach((kind, i) => {
    if (i === 2) sep("sub:special"); // Text-Bausteine | Formular-Daten
    add({ id: specId({ unit: "special", kind }), parentId: "sub:special", title: t(SPECIAL_LABEL[kind]) });
  });

  sep(ROOT);
  add({ id: "sub:opts", parentId: ROOT, title: t("menuSettings") });
  for (const o of OPTIONS) {
    add({ id: OPT + o.key, parentId: "sub:opts", type: "checkbox", checked: settings[o.key], title: t(o.title) });
  }
}
