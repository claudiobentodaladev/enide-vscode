import { Grammer } from "../languages/grammar.js";
import { getLanguage } from "./utils/getLanguage.js";

export async function EnideGrammar(EnideCode: string) {
  const Language = await getLanguage(EnideCode);
  const grammar = Grammer(Language);

  if (!grammar) {
    throw new Error("Grammar not loaded");
  }

  return grammar;
}
