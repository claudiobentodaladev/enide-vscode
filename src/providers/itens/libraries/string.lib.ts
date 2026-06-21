import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";

export const STRING_LIB: KwDef[] = [
  {
    label: "Tamanho",
    detail: "Tamanho(str)",
    docs: "Comprimento da string.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Tamanho(${1:str})",
  },
  {
    label: "Maiúsculo",
    detail: "Maiúsculo(str)",
    docs: "Converte para **maiúsculas**.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Maiúsculo(${1:str})",
  },
  {
    label: "Minúsculo",
    detail: "Minúsculo(str)",
    docs: "Converte para **minúsculas**.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Minúsculo(${1:str})",
  },
  {
    label: "Incluí",
    detail: "Incluí(str, sub)",
    docs: "Verifica se `str` contém a substring `sub`.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Incluí(${1:str}, ${2:substring})",
  },
  {
    label: "Repetir",
    detail: "Repetir(str, n)",
    docs: "Repete uma string `n` vezes.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Repetir(${1:str}, ${2:vezes})",
  },
];
