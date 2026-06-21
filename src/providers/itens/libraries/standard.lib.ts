import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../enide-grammar/languages/grammar.interface";

export const STANDARD_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const StdLib = Grammar.library.__standard;
  const TypeGrmmar = Grammar.types;

  return [
    {
      label: StdLib.__isarray.main,
      detail: StdLib.__isarray.main.concat("(value)"),
      docs: StdLib.__isarray.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StdLib.__isarray.main.concat("(${1:value})"),
    },
    {
      label: StdLib.__isobject.main,
      detail: StdLib.__isobject.main.concat("(value)"),
      docs: StdLib.__isobject.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StdLib.__isobject.main.concat("(${1:value})"),
    },
    {
      label: StdLib.__typeof.main,
      detail: StdLib.__typeof.main.concat("(value)"),
      docs: StdLib.__typeof.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: StdLib.__typeof.main.concat("(${1:value})"),
    },
    {
      label: StdLib.__parse.main,
      detail: StdLib.__parse.main.concat("(value)"),
      docs: StdLib.__parse.__description
        .concat(
          ".\n\n```nd\n",
          `${StdLib.__parse.main}("42")  /* → ${TypeGrmmar.__number.main} 42 */\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Function,
      snippet: StdLib.__parse.main.concat("(${1:value})"),
    },
  ];
};
