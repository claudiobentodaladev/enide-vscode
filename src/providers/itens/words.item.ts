import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";
import { capitalize } from "../enide-grammar/languages/utils/cases.string";

export const WORDS = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const Words = Grammar.words;
  const Builtins = Grammar.methods.method;
  const Types = Grammar.types;
  const Identifier = Grammar.example;
  const Sentences = Grammar.methods.sentences;

  return [
    {
      label: Words.__new.main,
      detail: Words.__new.main.concat(` ${Identifier.__object[0]}(args)`),
      docs: Words.__new.__description
        .concat(
          ".\n\n```nd\n",
          `${Types.__object.main} Me = ${Words.__new.main} ${Identifier.__object[0]}("Claudio", 17);\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: Words.__new.main.concat(
        " ${1:",
        capitalize(Identifier.__string[0]),
        "}(${2:arguments})",
      ),
    },
    {
      label: Words.__this.main,
      detail: Words.__this.main.concat(".propriedade"),
      docs: Words.__this.__description
        .concat(
          ".\n\n```nd\n",
          `${Builtins.__print.main}(${Words.__this.main}.${Identifier.__string[0]});\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: Words.__extends.main,
      detail: `${Sentences.__class.main} Children `.concat(
        Words.__extends.main,
        " dad",
      ),
      docs: Words.__extends.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__class.main} Cat ${Words.__extends.main} Animal {\n    ...\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Keyword,
    },
  ];
};
