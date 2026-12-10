import { fake, generate } from "./lorem";
import { insertIntoPage } from "../content/insert";
import { buildMenus, parseOption, parseSpec, REPEAT, repeatTitle, ROOT, rootTitle } from "./menu";
import { load, saveLast, saveSettings } from "./settings";
import type { InsertResult, Payload, Settings, Spec } from "../shared/types";

function makePayload(spec: Spec, settings: Settings, requireFocus: boolean, targetId: number | null): Payload {
  const { text, html } = generate(spec, settings.classicStart);
  return {
    text,
    html,
    typed: { email: fake.email(), url: fake.url(), tel: fake.phone(), number: fake.number() },
    settings,
    requireFocus,
    targetId,
  };
}

async function copy(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    console.warn("[lorem] Kopieren fehlgeschlagen:", e);
  }
}

/** true, wenn in mindestens einem Frame eingefügt wurde */
async function inject(tabId: number, payload: Payload, frameId?: number): Promise<boolean> {
  try {
    const results = await browser.scripting.executeScript({
      target: frameId !== undefined ? { tabId, frameIds: [frameId] } : { tabId, allFrames: true },
      func: insertIntoPage,
      args: [payload],
    });
    return results.some((r) => (r.result as InsertResult) === "inserted");
  } catch (e) {
    console.warn("[lorem] Einfügen fehlgeschlagen:", e);
    return false;
  }
}

// ---------- Kontextmenü ----------
async function init(): Promise<void> {
  const { settings, last } = await load();
  await buildMenus(settings, last);
}
browser.runtime.onInstalled.addListener(init);
browser.runtime.onStartup.addListener(init);

// Titel dynamisch: im Eingabefeld „einfügen“, sonst „kopieren“
browser.menus.onShown.addListener(async (info) => {
  if (!info.menuIds.includes(ROOT)) return;
  await browser.menus.update(ROOT, { title: rootTitle(info.editable) });
  browser.menus.refresh();
});

browser.menus.onClicked.addListener(async (info, tab) => {
  const { settings, last } = await load();

  const opt = parseOption(info.menuItemId);
  if (opt) {
    await saveSettings({ ...settings, [opt]: Boolean(info.checked) });
    return;
  }

  const spec = info.menuItemId === REPEAT ? last : parseSpec(info.menuItemId);
  if (!spec) return;
  await saveLast(spec);
  void browser.menus.update(REPEAT, { title: repeatTitle(spec) });

  const payload = makePayload(spec, settings, false, info.targetElementId ?? null);
  const inserted = info.editable && tab?.id !== undefined && (await inject(tab.id, payload, info.frameId ?? 0));
  if (!inserted) await copy(payload.text);
});

// ---------- Shortcut Alt+I: letzte Auswahl einfügen ----------
browser.commands.onCommand.addListener(async (command, tab) => {
  if (command !== "insert-last") return;
  const tabId = tab?.id ?? (await browser.tabs.query({ active: true, currentWindow: true }))[0]?.id;
  if (tabId === undefined) return;
  const { settings, last } = await load();
  await inject(tabId, makePayload(last, settings, true, null));
});
