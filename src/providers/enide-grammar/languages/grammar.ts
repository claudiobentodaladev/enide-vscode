import lang from "./grammar.import.js";
import { Language } from "./grammar.class.js";

export function Grammer(Languages: string) {
  const instance =
    Object.values(lang as Record<string, Language>).find(
      (g) => g.language === Languages.toLowerCase(),
    ) ?? null;

  return instance ? instance.grammar() : null;
}
