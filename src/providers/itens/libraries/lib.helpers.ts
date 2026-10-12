import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { DocStructure, LanguageGrammar } from "../../../interfaces";
import config from "../../../core/config";
import { doc, esc } from "../../utils/markdown";

/** `#include<math.lib>;` written with the words of the current language. */
export function includeLine(Grammar: LanguageGrammar, lib: DocStructure): string {
  return `#${Grammar.include.main}<${lib.main}.${config.includes.extension.library}>;`;
}

function note(Grammar: LanguageGrammar, lib: DocStructure): string {
  return `Library \`${lib.main}\` — requires \`${includeLine(Grammar, lib)}\``;
}

/** A library function, called like `Name(a, b)`. */
export function libFunction(
  Grammar: LanguageGrammar,
  lib: DocStructure,
  entry: DocStructure,
  params: string[],
  example: string,
): KwDef {
  const holes = params
    .map((param, index) => `\${${index + 1}:${esc(param)}}`)
    .join(", ");

  return {
    label: entry.main,
    detail: `${entry.main}(${params.join(", ")})`,
    docs: doc(entry.__description, example, note(Grammar, lib)),
    kind: vscode.CompletionItemKind.Function,
    snippet: `${esc(entry.main)}(${holes})`,
  };
}

/** A library value that is read without parentheses (e.g. `PI`, `year`). */
export function libValue(
  Grammar: LanguageGrammar,
  lib: DocStructure,
  entry: DocStructure,
  example: string,
  kind: vscode.CompletionItemKind = vscode.CompletionItemKind.Constant,
): KwDef {
  return {
    label: entry.main,
    detail: `${lib.main} · ${entry.main}`,
    docs: doc(entry.__description, example, note(Grammar, lib)),
    kind,
  };
}
