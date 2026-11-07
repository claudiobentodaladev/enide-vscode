import * as vscode from "vscode";
import type { LanguageGrammar } from "../interfaces";

export type GrammarResolver = (
  document: vscode.TextDocument,
) => LanguageGrammar | undefined;
