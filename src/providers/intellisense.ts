import * as vscode from "vscode";

import { ENIDE_LANGUAGE_ID } from "../constants/index";
import { EnideSignatureHelpProvider } from "./utils/EnideSignatureHelpProvider";
import { EnideCompletionProvider } from "./utils/EnideCompletionProvider";
import { EnideHoverProvider } from "./utils/EnideHoverProvider";
import { EnideGrammar } from "./enide-grammar/core/enide.grammar";
import { GrammarResolver } from "./grammarResolver";

function createGrammarResolver(
  context: vscode.ExtensionContext,
): GrammarResolver {
  const cache = new Map<string, ReturnType<typeof EnideGrammar>>();

  context.subscriptions.push(
    vscode.workspace.onDidChangeTextDocument((e) => {
      cache.delete(e.document.uri.toString());
    }),
    vscode.workspace.onDidCloseTextDocument((doc) => {
      cache.delete(doc.uri.toString());
    }),
  );

  return (document: vscode.TextDocument) => {
    const key = document.uri.toString();
    if (!cache.has(key)) {
      cache.set(key, EnideGrammar(document.getText()));
    }
    return cache.get(key);
  };
}

export async function registerIntelliSense(
  context: vscode.ExtensionContext,
): Promise<void> {
  const resolver = createGrammarResolver(context);

  const selector: vscode.DocumentSelector = [
    { scheme: "file", language: ENIDE_LANGUAGE_ID },
    { scheme: "untitled", language: ENIDE_LANGUAGE_ID },
  ];

  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(
      selector,
      new EnideCompletionProvider(resolver),
      "#",
      ".",
      "<",
    ),

    vscode.languages.registerHoverProvider(
      selector,
      new EnideHoverProvider(resolver),
    ),

    vscode.languages.registerSignatureHelpProvider(
      selector,
      new EnideSignatureHelpProvider(resolver),
      "(",
      ",",
    ),
  );
}
