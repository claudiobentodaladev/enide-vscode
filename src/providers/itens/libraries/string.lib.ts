import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../enide-grammar/languages/grammar.interface";

export const STRING_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const StringLib = Grammar.library.__string;

  return [
    {
      label: StringLib.__length.main,
      detail: StringLib.__length.main.concat("(str)"),
      docs: StringLib.__length.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StringLib.__length.main.concat("(${1:str})"),
    },
    {
      label: StringLib.__toUpperCase.main,
      detail: StringLib.__toUpperCase.main.concat("(str)"),
      docs: StringLib.__toUpperCase.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StringLib.__toUpperCase.main.concat("(${1:str})"),
    },
    {
      label: StringLib.__toLowerCase.main,
      detail: StringLib.__toLowerCase.main.concat("(str)"),
      docs: StringLib.__toLowerCase.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StringLib.__toLowerCase.main.concat("(${1:str})"),
    },
    {
      label: StringLib.__include.main,
      detail: StringLib.__include.main.concat("(str, sub)"),
      docs: StringLib.__include.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StringLib.__include.main.concat("(${1:str}, ${2:substring})"),
    },
    {
      label: StringLib.__repeat.main,
      detail: StringLib.__repeat.main.concat("(str, n)"),
      docs: StringLib.__repeat.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StringLib.__repeat.main.concat("(${1:str}, ${2:vezes})"),
    },
  ];
};
