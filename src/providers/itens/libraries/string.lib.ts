import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../../interfaces";
import { libFunction } from "./lib.helpers";

export const STRING_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const S = Grammar.library.__string;
  const print = Grammar.methods.method.__print.main;
  const fn = (entry: typeof S.__length, params: string[], example: string) =>
    libFunction(Grammar, S.main, entry, params, example);

  return [
    fn(S.__length, ["text"], `${print}(${S.__length.main}("enide"));  /* 5 */`),
    fn(S.__toUpperCase, ["text"], `${print}(${S.__toUpperCase.main}("enide"));`),
    fn(S.__toLowerCase, ["text"], `${print}(${S.__toLowerCase.main}("ENIDE"));`),
    fn(S.__include, ["text", "part"], `${print}(${S.__include.main}("ENIDE", "EN"));`),
    fn(S.__repeat, ["text", "times"], `${print}(${S.__repeat.main}("ENIDE ", 3));`),
  ];
};
