import type { LanguageGrammar } from "./";

import lang from "./grammar.import";
import { Language } from "./grammar.class";

const modules = lang as Record<string, Language>;

/**
 * native name (lower-case) -> key, e.g. "español" -> "espanol".
 * Depends on the accent toggle, so it is rebuilt lazily after `resetLanguages()`.
 */
let nativeNameIndex: Map<string, string> | null = null;

function getNativeNameIndex(): Map<string, string> {
  if (nativeNameIndex) return nativeNameIndex;

  const index = new Map<string, string>();

  for (const [key, instance] of Object.entries(modules)) {
    const nativeName = instance.grammar().language;
    if (nativeName && nativeName.toLowerCase() !== key) {
      index.set(nativeName.toLowerCase(), key);
    }
  }

  nativeNameIndex = index;
  return index;
}

/** Drops every cached grammar. Call it whenever the accent toggle changes. */
export function resetLanguages(): void {
  nativeNameIndex = null;
  for (const instance of Object.values(modules)) instance.reset();
}

export function listLanguages(): string[] {
  return Object.keys(modules);
}

export function resolveLanguageKey(language: string): string | null {
  if (!language) return null;

  const key = language.toLowerCase();

  if (modules[key]) return key;

  return getNativeNameIndex().get(key) ?? null;
}

/** Grammar as written, without accent folding (diagnostic hints). */
export function RawGrammar(language: string): LanguageGrammar | null {
  const key = resolveLanguageKey(language);

  return key ? modules[key].raw() : null;
}

export function Grammer(language: string): LanguageGrammar | null {
  const key = resolveLanguageKey(language);

  return key ? modules[key].grammar() : null;
}
