import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../../interfaces";
import { libValue } from "./lib.helpers";

/**
 * In ENIDE the date entries are plain values (`print(year);`), not calls:
 * the CLI emits `const year = new Date().getFullYear();`.
 */
export const DATE_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const D = Grammar.library.__date;
  const print = Grammar.methods.method.__print.main;
  const value = (entry: typeof D.__now) =>
    libValue(
      Grammar,
      D.main,
      entry,
      `${print}(${entry.main});`,
      vscode.CompletionItemKind.Variable,
    );

  return [
    D.__now,
    D.__year,
    D.__month,
    D.__dayMonth,
    D.__dayWeek,
    D.__hour,
    D.__minute,
    D.__second,
    D.__milliseconds,
  ].map(value);
};
