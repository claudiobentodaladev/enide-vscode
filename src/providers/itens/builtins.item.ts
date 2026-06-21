import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export const BUILTINS: KwDef[] = [
  {
    label: "escreva",
    detail: "escreva(...valores)",
    docs: 'Imprime um ou mais valores no ecrã (print).\n\n```nd\nescreva("Olá, mundo!");\nescreva("Idade:", idade);\n```',
    kind: vscode.CompletionItemKind.Function,
    snippet: "escreva(${1:valor})",
  },
  {
    label: "leia",
    detail: "leia(tipo, variável)",
    docs: "Lê um valor da entrada do utilizador e guarda na variável.\n\n```nd\nnúmero idade;\nleia(número, idade);\n```",
    kind: vscode.CompletionItemKind.Function,
    snippet: "leia(${1:número}, ${2:variavel})",
  },
  {
    label: "retornar",
    detail: "retornar(valor)",
    docs: "Retorna um valor de uma função (return).\n\n```nd\nfunção quadrado(número n) {\n    retornar(n * n);\n}\n```",
    kind: vscode.CompletionItemKind.Keyword,
    snippet: "retornar(${1:valor})",
  },
  {
    label: "parar",
    detail: "parar",
    docs: "Sai de um ciclo imediatamente (break).",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "continuar",
    detail: "continuar",
    docs: "Salta para a próxima iteração do ciclo (continue).",
    kind: vscode.CompletionItemKind.Keyword,
  },
];
