import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export function toCompletionItem(kw: KwDef): vscode.CompletionItem {
  const item = new vscode.CompletionItem(kw.label, kw.kind);
  item.detail = kw.detail;
  item.documentation = new vscode.MarkdownString(kw.docs, true);

  if (kw.snippet) {
    item.insertText = new vscode.SnippetString(kw.snippet);
  } else if (kw.insertText) {
    item.insertText = kw.insertText;
  }

  if (kw.filterText) item.filterText = kw.filterText;

  return item;
}
