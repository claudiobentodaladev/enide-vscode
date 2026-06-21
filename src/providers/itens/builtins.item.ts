import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";

export const BUILTINS = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const Builtins = Grammar.methods.method;
  const StdLib = Grammar.library.__standard;
  const Sentences = Grammar.methods.sentences;
  const Identifier = Grammar.example;
  const Types = Grammar.types;

  return [
    {
      label: Builtins.__print.main,
      detail: Builtins.__print.main.concat("(...values);"),
      docs: Builtins.__print.__description
        .concat(".\\n\\n```nd\\n", `${Builtins.__print.main}("Picasso");\\n`)
        .concat("```"),
      kind: vscode.CompletionItemKind.Function,
      snippet: Builtins.__print.main.concat("(${1:value});"),
    },
    {
      label: Builtins.__scan.main,
      detail: Builtins.__scan.main.concat("(type, variable);"),
      docs: Builtins.__scan.__description
        .concat(
          ".\\n\\n```nd\\n",
          `${Types.__number.main} ${Identifier.__number[0]};\\n`,
          `${Builtins.__scan.main}(${Types.__number.main}, ${Identifier.__number[0]});\\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Function,
      snippet: Builtins.__scan.main.concat(
        "(${1:",
        StdLib.__typeof.main,
        "}, ${2:variable});",
      ),
    },
    {
      label: Builtins.__return.main,
      detail: Builtins.__return.main.concat("(value);"),
      docs: Builtins.__return.__description
        .concat(
          ".\\n\\n```nd\\n",
          `${Sentences.__function.main} ${Identifier.__function[0]}(${Types.__number.main} n) {\n    ${Builtins.__return.main}("Picasso");\n}\\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: Builtins.__return.main.concat("(${1:value});"),
    },
    {
      label: Builtins.__break.main,
      detail: Builtins.__break.main,
      docs: Builtins.__break.__description.concat("."),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: Builtins.__break.__description.concat(";"),
    },
    {
      label: Builtins.__continue.main,
      detail: Builtins.__continue.main,
      docs: Builtins.__continue.__description.concat("."),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: Builtins.__continue.__description.concat(";"),
    },
  ];
};
