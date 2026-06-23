import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";
import { EXTENSION } from "../../constants";

export const INCLUDES = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const Include = Grammar.include;
  const Lib = Grammar.library;

  return [
    {
      label: `#${Include.main}<${Lib.__math.main.main}.${EXTENSION.file}>;`,
      detail: "",
      docs: Include.__description,
      kind: vscode.CompletionItemKind.Module,
      insertText: `${Include.main}<file.${EXTENSION.library}>;`,
    },
    {
      label: `#${Include.main}<${Lib.__math.main.main}.${EXTENSION.library}>;`,
      detail: Lib.__math.main.__description,
      docs: `${Lib.__math.__pi.__description} ,${Lib.__math.__sqrt.__description}, etc.`,
      kind: vscode.CompletionItemKind.Module,
      insertText: `${Include.main}<${Lib.__math.main.main}.${EXTENSION.library}>;`,
    },
    {
      label: `#${Include.main}<${Lib.__date.main.main}.${EXTENSION.library}>;`,
      detail: Lib.__date.main.__description,
      docs: `${Lib.__date.__now.__description} ,${Lib.__date.__year.__description}, etc.`,
      kind: vscode.CompletionItemKind.Module,
      insertText: `${Include.main}<${Lib.__date.main.main}.${EXTENSION.library}>;`,
    },
    {
      label: `#${Include.main}<${Lib.__string.main.main}.${EXTENSION.library}>;`,
      detail: Lib.__string.main.__description,
      docs: `${Lib.__string.__length.__description} ,${Lib.__string.__toUpperCase.__description}, etc.`,
      kind: vscode.CompletionItemKind.Module,
      insertText: `${Include.main}<${Lib.__string.main.main}.${EXTENSION.library}>;`,
    },
  ];
};
