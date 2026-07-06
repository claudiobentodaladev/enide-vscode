import * as vscode from "vscode";

import { GrammarResolver } from "../grammarResolver";
import { SIG_INDEX } from "./signatures";
import { isUtf88Enabled } from "../enide-grammar/languages/utils/unicodeNormalize";

export class EnideSignatureHelpProvider
  implements vscode.SignatureHelpProvider
{
  private readonly sigCache = new Map<
    string,
    Map<string, vscode.SignatureInformation>
  >();

  constructor(private readonly resolver: GrammarResolver) {}

  private getSigIndex(
    document: vscode.TextDocument,
  ): Map<string, vscode.SignatureInformation> | undefined {
    const grammar = this.resolver(document);
    if (!grammar) {
      return undefined;
    }

    const key = `${grammar.language}::${isUtf88Enabled() ? "1" : "0"}`;
    if (!this.sigCache.has(key)) {
      const idx = SIG_INDEX(grammar);
      if (idx) {
        this.sigCache.set(key, idx);
      }
      return idx;
    }

    return this.sigCache.get(key);
  }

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

    const Sig = this.getSigIndex(document);
    if (!Sig) {
      return undefined;
    }

    const funcName = match[1];
    const sigInfo = Sig.get(funcName);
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
