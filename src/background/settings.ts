import type { Settings, Spec } from "../shared/types";

export const DEFAULT_SETTINGS: Settings = {
  classicStart: true,
  replace: false,
  respectMaxLength: true,
  smartTypes: true,
  richHtml: true,
};

export const DEFAULT_SPEC: Spec = { unit: "paragraphs", n: 1 };

interface Stored {
  settings: Settings;
  last: Spec;
}

export async function load(): Promise<Stored> {
  const r = (await browser.storage.local.get(["settings", "last"])) as Partial<Stored>;
  return { settings: { ...DEFAULT_SETTINGS, ...r.settings }, last: r.last ?? DEFAULT_SPEC };
}

export const saveSettings = (settings: Settings) => browser.storage.local.set({ settings });
export const saveLast = (last: Spec) => browser.storage.local.set({ last });
