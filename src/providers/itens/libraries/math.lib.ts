import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../../interfaces";
import { libFunction, libValue } from "./lib.helpers";

export const MATH_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const M = Grammar.library.__math;
  const print = Grammar.methods.method.__print.main;
  const num = Grammar.types.__number.main;
  const fn = (entry: typeof M.__sqrt, params: string[], example: string) =>
    libFunction(Grammar, M.main, entry, params, example);

  return [
    libValue(Grammar, M.main, M.__pi, `${print}(${M.__pi.main});`),
    fn(M.__sqrt, [num], `${print}(${M.__sqrt.main}(144));  /* 12 */`),
    fn(M.__pow, ["base", "exponent"], `${print}(${M.__pow.main}(2, 10));  /* 1024 */`),
    fn(M.__round, [num], `${print}(${M.__round.main}(3.7));  /* 4 */`),
    fn(M.__random, [], `${print}(${M.__random.main}());`),
    fn(M.__max, ["a", "b"], `${print}(${M.__max.main}(3, 9));  /* 9 */`),
    fn(M.__min, ["a", "b"], `${print}(${M.__min.main}(3, 9));  /* 3 */`),
    fn(M.__isNumber, ["value"], `${print}(${M.__isNumber.main}(7));`),
    fn(M.__isInteger, ["value"], `${print}(${M.__isInteger.main}(7));`),
    fn(M.__isFloat, ["value"], `${print}(${M.__isFloat.main}(7.5));`),
    fn(M.__cos, ["angle"], `${print}(${M.__cos.main}(0));  /* 1 */`),
    fn(M.__sin, ["angle"], `${print}(${M.__sin.main}(0));  /* 0 */`),
    fn(M.__tan, ["angle"], `${print}(${M.__tan.main}(0));  /* 0 */`),
  ];
};
