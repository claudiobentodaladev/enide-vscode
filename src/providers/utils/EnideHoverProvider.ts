import * as vscode from "vscode";
import type { GrammarResolver } from "../grammarResolver";

export class EnideHoverProvider implements vscode.HoverProvider {
  constructor(private readonly resolver: GrammarResolver) {}

  provideHover(): vscode.ProviderResult<vscode.Hover> {
    return undefined;
  }
}
