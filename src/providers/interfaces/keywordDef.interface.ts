import * as vscode from "vscode";

export interface KwDef {
  label: string;
  detail: string;
  docs: string;
  kind: vscode.CompletionItemKind;
  snippet?: string;
  insertText?: string;
  filterText?: string;
}
