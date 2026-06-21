import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../enide-grammar/languages/grammar.interface";

export const MATH_LIB = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const MathLib = Grammar.library.__math;
  const TypeGrmmar = Grammar.types;

  return [
    {
      label: MathLib.__pi.main,
      detail: MathLib.main.main.concat(" · ", MathLib.__pi.main),
      docs: MathLib.__pi.__description.concat("."),
      kind: vscode.CompletionItemKind.Constant,
    },
    {
      label: MathLib.__sqrt.main,
      detail: MathLib.__sqrt.main.concat(`(${TypeGrmmar.__number.main})`),
      docs: MathLib.__sqrt.__description
        .concat(".\n\n```nd\n", `${MathLib.__sqrt.main}(144)  /* 12 */\n`)
        .concat("```"),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__sqrt.main.concat("()"),
    },
    {
      label: MathLib.__pow.main,
      detail: MathLib.__pow.main.concat("(base, expoent)"),
      docs: MathLib.__pow.__description
        .concat(".\n\n```nd\n", `${MathLib.__pow.main}(2, 10)  /* 1024 */\n`)
        .concat("```"),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__pow.main.concat("(${1:base}, ${2:expoent})"),
    },
    {
      label: MathLib.__round.main,
      detail: MathLib.__round.main.concat(`(${TypeGrmmar.__number.main})`),
      docs: MathLib.__round.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__round.main.concat("()"),
    },
    {
      label: MathLib.__random.main,
      detail: MathLib.__random.main.concat("()"),
      docs: MathLib.__random.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__random.main.concat("()"),
    },
    {
      label: MathLib.__max.main,
      detail: MathLib.__max.main.concat("(a, b)"),
      docs: MathLib.__max.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__max.main.concat("(${1:a}, ${2:b})"),
    },
    {
      label: MathLib.__min.main,
      detail: MathLib.__min.main.concat("(a, b)"),
      docs: MathLib.__min.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__min.main.concat("(${1:a}, ${2:b})"),
    },
    {
      label: MathLib.__isNumber.main,
      detail: MathLib.__isNumber.main.concat("(value)"),
      docs: MathLib.__isNumber.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__isNumber.main.concat("(${1:value})"),
    },
    {
      label: MathLib.__isInteger.main,
      detail: MathLib.__isInteger.main.concat("(value)"),
      docs: MathLib.__isInteger.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__isInteger.main.concat("(${1:value})"),
    },
    {
      label: MathLib.__isFloat.main,
      detail: MathLib.__isFloat.main.concat("(value)"),
      docs: MathLib.__isFloat.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__isFloat.main.concat("(${1:value})"),
    },
    {
      label: MathLib.__cos.main,
      detail: MathLib.__cos.main.concat("(angle)"),
      docs: MathLib.__cos.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__cos.main.concat("(${1:angle})"),
    },
    {
      label: MathLib.__sin.main,
      detail: MathLib.__sin.main.concat("(angle)"),
      docs: MathLib.__sin.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__sin.main.concat("(${1:angle})"),
    },
    {
      label: MathLib.__tan.main,
      detail: MathLib.__tan.main.concat("(angle)"),
      docs: MathLib.__tan.__description.concat("."),
      kind: vscode.CompletionItemKind.Function,
      snippet: MathLib.__tan.main.concat("(${1:angle})"),
    },
  ];
};
