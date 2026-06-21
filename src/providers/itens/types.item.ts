import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export const TYPES: KwDef[] = [
  {
    label: "número",
    detail: "tipo número",
    docs: "Declara uma variável do tipo **número** (inteiro ou decimal).\n\n```nd\nnúmero idade = 16;\nnúmero média = 9.5;\n```",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "texto",
    detail: "tipo texto",
    docs: 'Declara uma variável do tipo **texto** (string).\n\n```nd\ntexto nome = "claudio";\n```',
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "bool",
    detail: "tipo bool",
    docs: "Declara uma variável do tipo **booleano** (`verdadeiro` ou `falso`).\n\n```nd\nbool éAdulto = falso;\n```",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "objecto",
    detail: "tipo objecto",
    docs: 'Declara um **objecto** estático com propriedades tipadas.\n\n```nd\nobjecto pessoa = {\n    texto nome = "claudio";\n    número idade = 16;\n}\n```',
    kind: vscode.CompletionItemKind.Keyword,
    snippet: 'objecto ${1:nome} = {\n\t${2:texto chave = "valor";}\n}',
  },
  {
    label: "vazio",
    detail: "tipo vazio",
    docs: "Declara uma **função sem valor de retorno** (void).\n\n```nd\nvazio função iniciar() { ... }\n```",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "vector",
    detail: "tipo vector",
    docs: 'Declara uma **lista ordenada** de valores.\n\n```nd\ntexto frutas = ["maçã", "banana"];\nnúmero pontos = [];\n```',
    kind: vscode.CompletionItemKind.Keyword,
  },
];
