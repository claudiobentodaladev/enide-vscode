import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../../interfaces";
import { libFunction } from "./lib.helpers";

export const ARRAY_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const A = Grammar.library.__array;
  const print = Grammar.methods.method.__print.main;
  const list = Grammar.example.__array[0];
  const fn = (entry: typeof A.__length, params: string[], example: string) =>
    libFunction(Grammar, A.main, entry, params, example);

  return [
    fn(A.__length, ["array"], `${print}(${A.__length.main}(${list}));`),
    fn(A.__join, ["array", "separator"], `${print}(${A.__join.main}(${list}, ", "));`),
    fn(A.__addStart, ["array", "value"], `${A.__addStart.main}(${list}, 7);`),
    fn(A.__addEnd, ["array", "value"], `${A.__addEnd.main}(${list}, 7);`),
  ];
};
