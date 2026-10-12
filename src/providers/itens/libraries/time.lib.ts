import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../../interfaces";
import { libFunction } from "./lib.helpers";

export const TIME_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const T = Grammar.library.__time;
  const S = Grammar.methods.sentences;
  const M = Grammar.methods.method;
  const callback = Grammar.example.__function[0];
  const fn = (entry: typeof T.__timeOut, params: string[], example: string) =>
    libFunction(Grammar, T.main, entry, params, example);

  const body = `${S.__function.main} ${callback}() {\n    ${M.__print.main}("tick");\n}\n`;

  return [
    fn(T.__timeOut, ["callback", "milliseconds"], `${body}${T.__timeOut.main}(${callback}, 1000);`),
    fn(T.__timeInterval, ["callback", "milliseconds"], `${body}${T.__timeInterval.main}(${callback}, 1000);`),
  ];
};
