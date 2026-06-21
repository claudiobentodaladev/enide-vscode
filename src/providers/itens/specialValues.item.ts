import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export const SPECIAL_VALUES: KwDef[] = [
  {
    label: "verdadeiro",
    detail: "valor booleano verdadeiro",
    docs: "Valor booleano **verdadeiro** (true).",
    kind: vscode.CompletionItemKind.Value,
  },
  {
    label: "falso",
    detail: "valor booleano falso",
    docs: "Valor booleano **falso** (false).",
    kind: vscode.CompletionItemKind.Value,
  },
  {
    label: "nulo",
    detail: "ausência de valor",
    docs: "Representa a **ausência de valor** (null).",
    kind: vscode.CompletionItemKind.Value,
  },
];
