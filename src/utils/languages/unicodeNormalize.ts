import { GLOBAL_MAP } from "./GLOBALMAP";

/**
 * Editor counterpart of the CLI `Normalize`.
 *
 * CLI: accents are kept only when the last argument is `utf-8`.
 * Extension: the status-bar toggle plays the role of that argument.
 *   - enabled  -> accents are stripped (same as running the CLI without `utf-8`)
 *   - disabled -> accents are kept     (the extension appends `utf-8` when running)
 */
let utf8Enabled = false;

export const setUtf8Enabled = (value: boolean): void => {
  utf8Enabled = value;
};

export const isUtf8Enabled = (): boolean => utf8Enabled;

export function stripAccents(str: string): string {
  if (!str) return "";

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

export function Normalize(str: string): string {
  if (!str) return "";

  if (!utf8Enabled) return str;

  return stripAccents(str);
}
