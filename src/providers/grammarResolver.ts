import * as vscode from "vscode";
import { LanguageGrammar } from "../interfaces";

export type GrammarResolver = (
  document: vscode.TextDocument,
) => LanguageGrammar | undefined;
