import type { Spec, SpecialKind } from "../shared/types";

const WORDS = (
  "a ac accumsan adipiscing aenean aliquam aliquet amet ante arcu at auctor augue bibendum " +
  "blandit commodo condimentum congue consectetur consequat convallis cras cursus dapibus diam " +
  "dictum dignissim dolor donec dui duis egestas eget eleifend elementum elit enim erat eros est " +
  "et eu euismod facilisis fames faucibus felis fermentum feugiat fringilla fusce gravida habitant " +
  "hendrerit iaculis id imperdiet in integer interdum ipsum justo lacinia lacus laoreet lectus leo " +
  "libero ligula lobortis lorem luctus maecenas magna malesuada massa mattis mauris metus mi " +
  "molestie mollis morbi nam nec neque netus nibh nisi nisl non nulla nullam nunc odio orci ornare " +
  "pellentesque pharetra phasellus placerat porta porttitor posuere praesent pretium proin pulvinar " +
  "purus quam quis quisque rhoncus risus rutrum sagittis sapien scelerisque sed sem semper senectus " +
  "sit sodales sollicitudin suscipit suspendisse tellus tempor tempus tincidunt tortor tristique " +
  "turpis ullamcorper ultrices ultricies urna ut varius vehicula vel velit venenatis vestibulum vitae " +
  "vivamus viverra volutpat vulputate"
).split(" ");

const CLASSIC = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
const CLASSIC_WORDS = "lorem ipsum dolor sit amet consectetur adipiscing elit".split(" ");

const FIRST = ["Anna", "Ben", "Clara", "David", "Emma", "Felix", "Greta", "Hannes", "Ida", "Jonas", "Lena", "Max", "Mia", "Paul", "Sophie", "Tom"];
const LAST = ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Hoffmann", "Koch", "Richter", "Klein"];
const STREETS = ["Hauptstraße", "Gartenweg", "Lindenallee", "Bahnhofstraße", "Schulstraße", "Am Markt"];
const CITIES = [["10115", "Berlin"], ["20095", "Hamburg"], ["80331", "München"], ["50667", "Köln"], ["60311", "Frankfurt am Main"]];

const rand = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
const pick = <T>(a: readonly T[]): T => a[rand(0, a.length - 1)]!;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const ENT: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ENT[c] ?? c);
const ascii = (s: string) =>
  s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");

/** n zufällige Wörter ohne direkte Wiederholung */
function words(n: number): string[] {
  const out: string[] = [];
  while (out.length < n) {
    const w = pick(WORDS);
    if (w !== out[out.length - 1]) out.push(w);
  }
  return out;
}

function sentence(): string {
  const w = words(rand(6, 15));
  if (w.length >= 9) w[rand(3, w.length - 4)] += ",";
  return cap(w.join(" ")) + ".";
}

function sentences(n: number, classic: boolean): string {
  const s = Array.from({ length: n }, sentence);
  if (classic) s[0] = CLASSIC;
  return s.join(" ");
}

const paragraph = (classic: boolean) => sentences(rand(4, 7), classic);

function wordText(n: number, classic: boolean): string {
  const w = words(n);
  if (classic) CLASSIC_WORDS.slice(0, n).forEach((cw, i) => (w[i] = cw));
  return cap(w.join(" "));
}

/** Exakt n Zeichen, endet nicht auf Leerzeichen */
function chars(n: number, classic: boolean): string {
  let t = "";
  let first = classic;
  while (t.length < n) {
    t += (t ? " " : "") + paragraph(first);
    first = false;
  }
  t = t.slice(0, n);
  return t.endsWith(" ") ? t.slice(0, -1) + "." : t;
}

export const fake = {
  name: () => `${pick(FIRST)} ${pick(LAST)}`,
  email: () => `${ascii(pick(FIRST))}.${ascii(pick(LAST))}@example.com`,
  url: () => `https://www.${pick(WORDS)}-${pick(WORDS)}.example/${words(2).join("-")}`,
  phone: () => `+49 ${rand(150, 179)} ${rand(1000000, 9999999)}`,
  number: () => String(rand(1, 9999)),
  date: () =>
    new Date(Date.now() - rand(0, 3650) * 864e5).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }),
  title: () => cap(words(rand(3, 6)).join(" ")),
  address: () => {
    const [zip, city] = pick(CITIES);
    return `${pick(STREETS)} ${rand(1, 120)}\n${zip} ${city}`;
  },
};

export interface Generated {
  text: string;
  html: string | null;
}

const toHtmlParagraphs = (t: string) => t.split("\n\n").map((p) => `<p>${esc(p)}</p>`).join("");

function special(kind: SpecialKind): Generated {
  if (kind === "list") {
    const items = Array.from({ length: rand(3, 6) }, () => cap(words(rand(2, 6)).join(" ")));
    return {
      text: items.map((i) => `• ${i}`).join("\n"),
      html: `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`,
    };
  }
  return { text: fake[kind](), html: null };
}

export function generate(spec: Spec, classic: boolean): Generated {
  switch (spec.unit) {
    case "words":
      return { text: wordText(spec.n, classic), html: null };
    case "sentences":
      return { text: sentences(spec.n, classic), html: null };
    case "chars":
      return { text: chars(spec.n, classic), html: null };
    case "paragraphs": {
      const text = Array.from({ length: spec.n }, (_, i) => paragraph(classic && i === 0)).join("\n\n");
      return { text, html: spec.n > 1 ? toHtmlParagraphs(text) : null };
    }
    case "special":
      return special(spec.kind);
  }
}
