import { GLOBAL_MAP } from "../GLOBALMAP.js";

let utf88Enabled = false;

export function setUtf88Enabled(value: boolean): void {
  utf88Enabled = value;
}

export function isUtf88Enabled(): boolean {
  return utf88Enabled;
}

export function Normalize(str: string): string {
  if (!str) return "";

  if (!utf88Enabled) return str;

  let normalized = str
    .split("")
    .map((char) => {
      const lower = char.toLowerCase();
      const mapped = GLOBAL_MAP[lower];
      if (mapped) {
        return char === char.toUpperCase() ? mapped.toUpperCase() : mapped;
      }
      return char;
    })
    .join("");

  normalized = normalized.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  return normalized.replace(/[^\x00-\x7F]/g, "");
}
