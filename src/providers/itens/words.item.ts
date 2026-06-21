import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export const WORDS: KwDef[] = [
  {
    label: "criar",
    detail: "criar NomeClasse(args)",
    docs: 'Cria uma nova **instância** de uma classe (new).\n\n```nd\nobjecto cão = criar Animal("Rex", 3);\n```',
    kind: vscode.CompletionItemKind.Keyword,
    snippet: "criar ${1:NomeClasse}(${2:argumentos})",
  },
  {
    label: "este",
    detail: "este.propriedade",
    docs: "Acede a atributos da **própria classe** (this).\n\n```nd\nescreva(este.nome);\n```",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "estender",
    detail: "classe Filho estender Pai",
    docs: "Declara que uma **classe herda** de outra (extends).\n\n```nd\nclasse Gato estender Animal {\n    ...\n}\n```",
    kind: vscode.CompletionItemKind.Keyword,
  },
];
