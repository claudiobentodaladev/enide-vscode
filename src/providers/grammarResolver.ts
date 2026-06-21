import * as vscode from "vscode";
import { LanguageGrammar } from "./enide-grammar/languages/grammar.interface";

export type GrammarResolver = (
  document: vscode.TextDocument,
) => LanguageGrammar | undefined;
