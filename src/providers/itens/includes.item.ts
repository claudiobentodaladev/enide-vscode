import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";

export const INCLUDES = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const Include = Grammar.include;
  const Lib = Grammar.library;

  return [
    {
      label: "#".concat(Include.main, "<", Lib.__math.main.main, ".lib>"),
      detail: Lib.__math.main.__description,
      docs: Lib.__math.__pi.__description.concat(
        ", ",
        Lib.__math.__sqrt.__description,
        ", etc.",
      ),
      kind: vscode.CompletionItemKind.Module,
      insertText: `${Include.main}<${Lib.__math.main.main}.lib>;"`,
    },
    {
      label: "#".concat(Include.main, "<", Lib.__date.main.main, ".lib>"),
      detail: Lib.__date.main.__description,
      docs: Lib.__date.__now.__description.concat(
        ", ",
        Lib.__date.__year.__description,
        ", etc.",
      ),
      kind: vscode.CompletionItemKind.Module,
      insertText: `${Include.main}<${Lib.__date.main.main}.lib>;"`,
    },
    {
      label: "#".concat(Include.main, "<", Lib.__string.main.main, ".lib>"),
      detail: Lib.__string.main.__description,
      docs: Lib.__string.__length.__description.concat(
        ", ",
        Lib.__string.__toUpperCase.__description,
        ", etc.",
      ),
      kind: vscode.CompletionItemKind.Module,
      insertText: `${Include.main}<${Lib.__string.main.main}.lib>;"`,
    },
  ];
};
