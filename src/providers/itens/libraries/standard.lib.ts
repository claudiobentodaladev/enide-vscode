import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../../interfaces";
import { libFunction } from "./lib.helpers";

export const STANDARD_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const L = Grammar.library.__standard;
  const print = Grammar.methods.method.__print.main;
  const fn = (entry: typeof L.__typeof, params: string[], example: string) =>
    libFunction(Grammar, L.main, entry, params, example);

  return [
    fn(L.__isarray, ["value"], `${print}(${L.__isarray.main}([23, 4, 9]));`),
    fn(L.__isobject, ["value"], `${print}(${L.__isobject.main}(${Grammar.example.__object[0]}));`),
    fn(L.__typeof, ["value"], `${print}(${L.__typeof.main}("claudio"));  /* ${Grammar.types.__string.main} */`),
    fn(L.__parse, ["text"], `${print}(${L.__parse.main}("42"));  /* ${Grammar.types.__number.main} 42 */`),
  ];
};
