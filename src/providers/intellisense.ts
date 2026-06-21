import * as vscode from "vscode";

import { ENIDE_LANGUAGE_ID } from "../constants/index";
import { EnideCompletionProvider } from "./utils/EnideCompletionProvider";
import { EnideHoverProvider } from "./utils/EnideHoverProvider";
import { EnideSignatureHelpProvider } from "./utils/EnideSignatureHelpProvider";

export function registerIntelliSense(context: vscode.ExtensionContext): void {
  const selector: vscode.DocumentSelector = [
    { scheme: "file", language: ENIDE_LANGUAGE_ID },
    { scheme: "untitled", language: ENIDE_LANGUAGE_ID },
  ];

  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(
      selector,
      new EnideCompletionProvider(),
      "#",
      ".",
      "<",
    ),

    vscode.languages.registerHoverProvider(selector, new EnideHoverProvider()),

    vscode.languages.registerSignatureHelpProvider(
      selector,
      new EnideSignatureHelpProvider(),
      "(",
      ",",
    ),
  );
}
