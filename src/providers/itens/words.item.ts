import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces";
import { capitalize } from "../../utils/languages/cases.string";
import { doc, esc } from "../utils/markdown";

export const WORDS = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const W = Grammar.words;
  const M = Grammar.methods.method;
  const S = Grammar.methods.sentences;
  const T = Grammar.types;
  const Id = Grammar.example;
  const className = capitalize(Id.__object[0]);

  return [
    {
      label: W.__new.main,
      detail: `${W.__new.main} ${className}(args)`,
      docs: doc(
        W.__new.__description,
        `${T.__object.main} ${Id.__object[1]} = ${W.__new.main} ${className}("Claudio", 17);`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: `${esc(W.__new.main)} \${1:${esc(className)}}(\${2:arguments})`,
    },
    {
      label: W.__this.main,
      detail: `${W.__this.main}.${Id.__string[0]}`,
      docs: doc(
        W.__this.__description,
        `${M.__print.main}(${W.__this.main}.${Id.__string[0]});`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: W.__extends.main,
      detail: `${S.__class.main} Child ${W.__extends.main} Parent`,
      docs: doc(
        W.__extends.__description,
        `${S.__class.main} Cat ${W.__extends.main} Animal {\n    ...\n}`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
  ];
};
