import { Grammer } from "../languages/grammar.js";
import { getLanguage } from "./utils/getLanguage.js";
import { LanguageGrammar } from "../languages/grammar.interface.js";

export function EnideGrammar(EnideCode: string): LanguageGrammar | undefined {
  const language = getLanguage(EnideCode);

  if (!language) {
    return undefined;
  }

  const grammar: LanguageGrammar | null = Grammer(language);

  return grammar ?? undefined;
}
