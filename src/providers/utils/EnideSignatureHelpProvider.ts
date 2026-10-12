import * as vscode from "vscode";

import { GrammarResolver } from "../grammarResolver";
import { SIG_INDEX } from "./signatures";
import { Normalize, isUtf8Enabled } from "../../utils/languages/unicodeNormalize";
import { findCallContext, isInsideStringOrComment } from "./codeContext";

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
    if (!grammar) return undefined;

    const key = `${grammar.language}::${isUtf8Enabled() ? "1" : "0"}`;
    if (!this.sigCache.has(key)) {
      const idx = SIG_INDEX(grammar);
      if (idx) this.sigCache.set(key, idx);
      return idx;
    }

    return this.sigCache.get(key);
  }

  provideSignatureHelp(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.SignatureHelp | undefined {
    const before = document.getText(
      new vscode.Range(new vscode.Position(0, 0), position),
    );

    // `print("a, b|` -> the cursor is text, not an argument list
    if (isInsideStringOrComment(before)) return undefined;

    // innermost open call, also across lines; strings/commas of nested calls are ignored
    const call = findCallContext(before);
    if (!call) return undefined;

    const sigInfo = this.getSigIndex(document)?.get(Normalize(call.name));
    if (!sigInfo) return undefined;

    const help = new vscode.SignatureHelp();
    help.signatures = [sigInfo];
    help.activeSignature = 0;
    help.activeParameter = Math.min(
      call.argument,
      Math.max(sigInfo.parameters.length - 1, 0),
    );
    return help;
  }
}
