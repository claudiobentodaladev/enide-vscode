import * as vscode from "vscode";
import type { GrammarResolver } from "../grammarResolver";

export class EnideSignatureHelpProvider
  implements vscode.SignatureHelpProvider
{
  constructor(private readonly resolver: GrammarResolver) {}

  provideSignatureHelp(): vscode.ProviderResult<vscode.SignatureHelp> {
    return undefined;
  }
}
