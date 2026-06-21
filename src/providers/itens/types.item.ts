import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";

export const TYPES = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const TypeGrmmar = Grammar.types;
  const Identifier = Grammar.example;

  return [
    {
      label: TypeGrmmar.__number.main,
      detail: `${Grammar.library.__standard.__typeof.main} ${TypeGrmmar.__number.main}`,
      docs: TypeGrmmar.__number.__description
        .concat(
          ".\\n\\n```nd\\n",
          `${Identifier.__number[0]} = 17;\\n${TypeGrmmar.__number.main} ${Identifier.__number[2]} = 18.7;`,
        )
        .concat("\\n```"),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: TypeGrmmar.__string.main,
      detail: `${Grammar.library.__standard.__typeof.main} ${TypeGrmmar.__string.main}`,
      docs: TypeGrmmar.__string.__description
        .concat(".\\n\\n```nd\\n", `${Identifier.__string[0]} = "Picasso";`)
        .concat("\\n```"),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: TypeGrmmar.__boolean.main,
      detail: `${Grammar.library.__standard.__typeof.main} ${TypeGrmmar.__boolean.main}`,
      docs: TypeGrmmar.__boolean.__description
        .concat(
          `${Grammar.specialValues.__true.main} | ${Grammar.specialValues.__false.main}`,
        )
        .concat(
          ".\\n\\n```nd\\n",
          `${Identifier.__boolean[0]} = ${Grammar.specialValues.__true.main};`,
        )
        .concat("\\n```"),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: TypeGrmmar.__object.main,
      detail: `${Grammar.library.__standard.__typeof.main} ${TypeGrmmar.__object.main}`,
      docs: TypeGrmmar.__object.__description
        .concat(
          ".\\n\\n```nd\\n",
          `${Identifier.__object[0]} = { ${TypeGrmmar.__string.main} ${Identifier.__string[0]} = "Picasso" };`,
        )
        .concat("\\n```"),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: `${TypeGrmmar.__object.main} `
        .concat("${1:")
        .concat(`${Identifier.__string[0]}} = {\n \n}`),
    },
  ];
};
