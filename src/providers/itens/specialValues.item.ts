import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";

export const SPECIAL_VALUES = (
  Grammar: LanguageGrammar | undefined,
): KwDef[] => {
  if (!Grammar) return [];
  const SpecialVals = Grammar.specialValues;

  return [
    {
      label: SpecialVals.__true.main,
      detail: "Boolean ".concat(SpecialVals.__true.main),
      docs: SpecialVals.__true.__description.concat("."),
      kind: vscode.CompletionItemKind.Value,
    },
    {
      label: SpecialVals.__false.main,
      detail: "Boolean ".concat(SpecialVals.__false.main),
      docs: SpecialVals.__false.__description.concat("."),
      kind: vscode.CompletionItemKind.Value,
    },
    {
      label: SpecialVals.__null.main,
      detail: SpecialVals.__null.__description.concat(".",SpecialVals.__null.main),
      docs: SpecialVals.__null.__description.concat("."),
      kind: vscode.CompletionItemKind.Value,
    },
  ];
};
