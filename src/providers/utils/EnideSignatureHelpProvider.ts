import * as vscode from "vscode";

import { SIG_INDEX } from "./signatures";

export class EnideSignatureHelpProvider implements vscode.SignatureHelpProvider {
  provideSignatureHelp(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.SignatureHelp | undefined {
    const prefix = document
      .lineAt(position)
      .text.substring(0, position.character);

    const match = prefix.match(/([\wÀ-ÖØ-öø-ÿ]+)\s*\([^)]*$/);
    if (!match) {
      return undefined;
    }

    const funcName = match[1];
    const sigInfo = SIG_INDEX.get(funcName);
    if (!sigInfo) {
      return undefined;
    }

    const argsStr = prefix.substring(prefix.lastIndexOf("(") + 1);
    const activeParam = Math.min(
      (argsStr.match(/,/g) ?? []).length,
      sigInfo.parameters.length - 1,
    );

    const help = new vscode.SignatureHelp();
    help.signatures = [sigInfo];
    help.activeSignature = 0;
    help.activeParameter = activeParam;
    return help;
  }
}
