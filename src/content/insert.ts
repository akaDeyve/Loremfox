import type { InsertResult, Payload } from "../shared/types";

/**
 * Wird per scripting.executeScript in die Seite injiziert.
 * WICHTIG: Muss komplett eigenständig sein (keine Laufzeit-Imports,
 * keine äußeren Referenzen), da die Funktion serialisiert wird.
 */
export function insertIntoPage(p: Payload): InsertResult {
  if (p.requireFocus && !document.hasFocus()) return "no-focus";

  // Ziel: Kontextmenü-Element > fokussiertes Element (inkl. Shadow DOM)
  let el: Element | null = null;
  if (p.targetId !== null) {
    try {
      el = (browser.menus.getTargetElement(p.targetId) as Element | undefined) ?? null;
    } catch {
      /* ignore */
    }
  }
  if (!el || !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || (el as HTMLElement).isContentEditable)) {
    el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  }
  if (!el) return "no-field";

  const s = p.settings;
  const fire = (t: Element, data: string) =>
    t.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true, inputType: "insertText", data }));

  /** Auf verfügbaren Platz kürzen – möglichst an Wortgrenze */
  const fit = (text: string, room: number): string => {
    if (room <= 0) return "";
    if (text.length <= room) return text;
    let cut = text.slice(0, room);
    const sp = cut.lastIndexOf(" ");
    if (sp > room * 0.6) cut = cut.slice(0, sp);
    return cut.replace(/[\s,]+$/, "");
  };

  // ---------- <input> / <textarea> ----------
  const TYPES = ["text", "search", "url", "tel", "password", "email", "number", ""];
  const isArea = el instanceof HTMLTextAreaElement;
  const isInput = el instanceof HTMLInputElement && TYPES.includes(el.type.toLowerCase());

  if (isArea || isInput) {
    const f = el as HTMLInputElement | HTMLTextAreaElement;
    if (f.readOnly || f.disabled) return "no-field";
    const type = isInput ? f.type.toLowerCase() : "textarea";

    let text = p.text;
    if (s.smartTypes && type in p.typed) text = p.typed[type as keyof Payload["typed"]];
    if (type === "number" && !/^-?\d+([.,]\d+)?$/.test(text)) text = p.typed.number;
    if (isInput) text = text.replace(/\s*\n+\s*/g, " "); // einzeilig

    f.focus();
    if (s.replace) f.select();

    // Auswahl (bei email/number nicht verfügbar)
    let start: number | null = null;
    let end: number | null = null;
    try {
      start = f.selectionStart;
      end = f.selectionEnd;
    } catch {
      /* ignore */
    }

    if (s.respectMaxLength && f.maxLength > 0) {
      const selected = start !== null && end !== null ? end - start : s.replace ? f.value.length : 0;
      text = fit(text, f.maxLength - (f.value.length - selected));
    }
    if (!text) return "inserted";

    // execCommand erhält Undo-Stack & triggert native Events (React/Vue/Angular)
    if (document.execCommand("insertText", false, text)) return "inserted";

    if (start !== null && end !== null) f.setRangeText(text, start, end, "end");
    else f.value = s.replace || type === "number" ? text : f.value + text;
    fire(f, text);
    f.dispatchEvent(new Event("change", { bubbles: true }));
    return "inserted";
  }

  // ---------- contenteditable ----------
  if (el instanceof HTMLElement && el.isContentEditable) {
    el.focus();
    if (s.replace) document.execCommand("selectAll");
    if (s.richHtml && p.html && document.execCommand("insertHTML", false, p.html)) return "inserted";
    if (document.execCommand("insertText", false, p.text)) return "inserted";

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return "no-field";
    const range = sel.getRangeAt(0);
    range.deleteContents();
    const node = document.createTextNode(p.text);
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
    fire(el, p.text);
    return "inserted";
  }

  return "no-field";
}
