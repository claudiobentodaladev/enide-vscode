import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces";
import { doc } from "../utils/markdown";

export const ACCESS_MODIFIERS = (
  Grammar: LanguageGrammar | undefined,
): KwDef[] => {
  if (!Grammar) return [];

  const Modifiers = Grammar.accessModifiers;
  const T = Grammar.types;
  const Id = Grammar.example;

  return [
    Modifiers.__private,
    Modifiers.__public,
    Modifiers.__protected,
    Modifiers.__readonly,
    Modifiers.__static,
  ].map((modifier) => ({
    label: modifier.main,
    detail: `Modifier: ${modifier.main}`,
    docs: doc(
      modifier.__description,
      `${modifier.main} ${T.__string.main} ${Id.__string[0]};`,
    ),
    kind: vscode.CompletionItemKind.Keyword,
  }));
};
