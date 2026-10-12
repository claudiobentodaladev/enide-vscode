import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces";
import { doc } from "../utils/markdown";

export const SPECIAL_VALUES = (
  Grammar: LanguageGrammar | undefined,
): KwDef[] => {
  if (!Grammar) return [];

  const V = Grammar.specialValues;
  const T = Grammar.types;
  const Id = Grammar.example;

  return [
    {
      label: V.__true.main,
      detail: `${T.__boolean.main} ${V.__true.main}`,
      docs: doc(V.__true.__description),
      kind: vscode.CompletionItemKind.Value,
    },
    {
      label: V.__false.main,
      detail: `${T.__boolean.main} ${V.__false.main}`,
      docs: doc(V.__false.__description),
      kind: vscode.CompletionItemKind.Value,
    },
    {
      label: V.__null.main,
      detail: V.__null.main,
      docs: doc(
        V.__null.__description,
        `${T.__string.main} ${Id.__string[0]} = ${V.__null.main};`,
      ),
      kind: vscode.CompletionItemKind.Value,
    },
  ];
};
