import { Grammer } from "../languages/grammar.js";
import { getLanguage } from "./utils/getLanguage.js";
import { LanguageGrammar } from "../languages/grammar.interface.js";

export async function EnideGrammar(
  EnideCode: string,
): Promise<LanguageGrammar> {
  const Language = getLanguage(EnideCode);
  const grammar: LanguageGrammar | null = Grammer(Language);

  if (!grammar) {
    throw new Error("Grammar not loaded");
  }

  return grammar;
}
