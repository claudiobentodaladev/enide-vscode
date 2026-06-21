import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";

export const STANDARD_LIB: KwDef[] = [
  {
    label: "éVector",
    detail: "éVector(valor)",
    docs: "Verifica se o valor é um **vector**.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "éVector(${1:valor})",
  },
  {
    label: "éObjecto",
    detail: "éObjecto(valor)",
    docs: "Verifica se o valor é um **objecto**.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "éObjecto(${1:valor})",
  },
  {
    label: "Tipo",
    detail: "Tipo(valor)",
    docs: "Retorna o **tipo** de um valor como texto.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Tipo(${1:valor})",
  },
  {
    label: "Parse",
    detail: "Parse(valor)",
    docs: 'Converte um texto para o **tipo correcto**.\n\n```nd\nParse("42")  /* → número 42 */\n```',
    kind: vscode.CompletionItemKind.Function,
    snippet: "Parse(${1:valor})",
  },
];
