import * as vscode from "vscode";
import type { GrammarResolver } from "../grammarResolver";

export class EnideCompletionProvider implements vscode.CompletionItemProvider {
  constructor(private readonly resolver: GrammarResolver) {}

  provideCompletionItems(): vscode.ProviderResult<
    vscode.CompletionItem[] | vscode.CompletionList
  > {
    return [];
  }
}
