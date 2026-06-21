import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../enide-grammar/languages/grammar.interface";

export const DATE_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const DateLib = Grammar.library.__date;

  return [
    {
      label: DateLib.__now.main,
      detail: DateLib.__now.main.concat("()"),
      docs: DateLib.__now.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__now.main,
    },
    {
      label: DateLib.__year.main,
      detail: DateLib.__year.main.concat(`(${DateLib.main.main})`),
      docs: DateLib.__year.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__year.main,
    },
    {
      label: DateLib.__month.main,
      detail: DateLib.__month.main.concat(`(${DateLib.main.main})`),
      docs: DateLib.__month.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__month.main,
    },
    {
      label: DateLib.__dayMonth.main,
      detail: DateLib.__dayMonth.main.concat(`(${DateLib.main.main})`),
      docs: DateLib.__dayMonth.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__dayMonth.main,
    },
    {
      label: DateLib.__dayWeek.main,
      detail: DateLib.__dayWeek.main.concat(`(${DateLib.main.main})`),
      docs: DateLib.__dayWeek.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__dayWeek.main,
    },
    {
      label: DateLib.__hour.main,
      detail: DateLib.__hour.main.concat(`(${DateLib.main.main})`),
      docs: DateLib.__hour.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__hour.main,
    },
    {
      label: DateLib.__minute.main,
      detail: DateLib.__minute.main.concat(`(${DateLib.main.main})`),
      docs: DateLib.__minute.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__minute.main,
    },
    {
      label: DateLib.__second.main,
      detail: DateLib.__second.main.concat(`(${DateLib.main.main})`),
      docs: DateLib.__second.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: DateLib.__second.main,
    },
  ];
};
