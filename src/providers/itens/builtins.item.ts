import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces";
import { doc, esc } from "../utils/markdown";

export const BUILTINS = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const M = Grammar.methods.method;
  const S = Grammar.methods.sentences;
  const T = Grammar.types;
  const Id = Grammar.example;

  const print = esc(M.__print.main);
  const clear = esc(M.__clear.main);
  const scan = esc(M.__scan.main);
  const ret = esc(M.__return.main);
  const types = [T.__number.main, T.__string.main, T.__boolean.main].map(esc);

  return [
    {
      label: M.__print.main,
      detail: `${M.__print.main}(...values);`,
      docs: doc(M.__print.__description, `${M.__print.main}("Picasso");`),
      kind: vscode.CompletionItemKind.Function,
      snippet: `${print}(\${1});`,
    },
    {
      label: M.__clear.main,
      detail: `${M.__clear.main}();`,
      docs: doc(M.__clear.__description, `${M.__clear.main}();`),
      kind: vscode.CompletionItemKind.Function,
      snippet: `${clear}();`,
    },
    {
      label: M.__scan.main,
      detail: `${M.__scan.main}(${T.__number.main}, variable);`,
      docs: doc(
        M.__scan.__description,
        `${T.__number.main} ${Id.__number[0]};\n${M.__scan.main}(${T.__number.main}, ${Id.__number[0]});`,
      ),
      kind: vscode.CompletionItemKind.Function,
      snippet: `${scan}(\${1|${types.join(",")}|}, \${2:${esc(Id.__number[0])}});`,
    },
    {
      label: M.__return.main,
      detail: `${M.__return.main}(value);`,
      docs: doc(
        M.__return.__description,
        `${S.__function.main} ${Id.__function[0]}(${T.__number.main} n) {\n    ${M.__return.main}("Picasso");\n}`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: `${ret}(\${1:value});`,
    },
    {
      label: M.__break.main,
      detail: M.__break.main,
      docs: doc(M.__break.__description),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: `${esc(M.__break.main)};`,
    },
    {
      label: M.__continue.main,
      detail: M.__continue.main,
      docs: doc(M.__continue.__description),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: `${esc(M.__continue.main)};`,
    },
  ];
};
