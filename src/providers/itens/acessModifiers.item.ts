import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";

export const ACCESS_MODIFIERS = (
  Grammar: LanguageGrammar | undefined,
): KwDef[] => {
  if (!Grammar) return [];
  const Modifiers = Grammar.accessModifiers;

  return [
    {
      label: Modifiers.__private.main,
      detail: "Modifier: ".concat(Modifiers.__private.main),
      docs: "Atribute **".concat(
        Modifiers.__private.main,
        "** — ",
        Modifiers.__private.__description,
        ".",
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: Modifiers.__public.main,
      detail: "Modifier: ".concat(Modifiers.__public.main),
      docs: "Atribute **".concat(
        Modifiers.__public.main,
        "** — ",
        Modifiers.__public.__description,
        ".",
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: Modifiers.__protected.main,
      detail: "Modifier: ".concat(Modifiers.__protected.main),
      docs: "Atribute **".concat(
        Modifiers.__protected.main,
        "** — ",
        Modifiers.__protected.__description,
        ".",
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: Modifiers.__readonly.main,
      detail: "Modifier: ".concat(Modifiers.__readonly.main),
      docs: "Atribute **".concat(
        Modifiers.__readonly.main,
        "** — ",
        Modifiers.__readonly.__description,
        ".",
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: Modifiers.__static.main,
      detail: "Modifier: ".concat(Modifiers.__static.main),
      docs: "Atribute **".concat(
        Modifiers.__static.main,
        "** — ",
        Modifiers.__static.__description,
        ".",
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
  ];
};
