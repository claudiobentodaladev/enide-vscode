import * as vscode from "vscode";

import { ENIDE_LANGUAGE_ID } from "../constants/index";
import { EnideSignatureHelpProvider } from "./utils/EnideSignatureHelpProvider";
import { EnideCompletionProvider } from "./utils/EnideCompletionProvider";
import { EnideHoverProvider } from "./utils/EnideHoverProvider";
import { registerDiagnostics, DiagnosticsController } from "./EnideDiagnostics";
import { GrammarResolver } from "./grammarResolver";
import { LanguageGrammar } from "../interfaces";
import { Grammer, resetLanguages } from "../core/languages";
import { getLanguageByCode } from "../utils/source";

interface CacheEntry {
  version: number;
  grammar: LanguageGrammar | undefined;
}

const grammarCache = new Map<string, CacheEntry>();

let diagnostics: DiagnosticsController | undefined;

export function clearGrammarCache(): void {
  grammarCache.clear();
  resetLanguages();
  diagnostics?.refreshAll();
}

function createGrammarResolver(
  context: vscode.ExtensionContext,
): GrammarResolver {
  context.subscriptions.push(
    vscode.workspace.onDidCloseTextDocument((doc) => {
      grammarCache.delete(doc.uri.toString());
    }),
  );

  return (document: vscode.TextDocument) => {
    const key = document.uri.toString();
    const cached = grammarCache.get(key);

    if (cached && cached.version === document.version) return cached.grammar;

    const language = getLanguageByCode(document.getText());
    const grammar = (language ? Grammer(language) : null) ?? undefined;

    grammarCache.set(key, { version: document.version, grammar });
    return grammar;
  };
}

export async function registerIntelliSense(
  context: vscode.ExtensionContext,
): Promise<void> {
  const resolver = createGrammarResolver(context);

  diagnostics = registerDiagnostics(context, resolver, ENIDE_LANGUAGE_ID);

  const selector: vscode.DocumentSelector = [
    { scheme: "file", language: ENIDE_LANGUAGE_ID },
    { scheme: "untitled", language: ENIDE_LANGUAGE_ID },
  ];

  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(
      selector,
      new EnideCompletionProvider(resolver),
      "#",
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
