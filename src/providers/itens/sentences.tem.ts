import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export const SENTENCES: KwDef[] = [
  {
    label: "função",
    detail: "função nome(params) { }",
    docs: "Declara uma **função**.\n\n```nd\nfunção somar(número a, número b) {\n    retornar(a + b);\n}\n```",
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "função ${1:nome}(${2:params}) {\n\t${3}\n}",
  },
  {
    label: "se",
    detail: "se(condição) { }",
    docs: 'Condicional **se** (if).\n\n```nd\nse(idade >= 18) {\n    escreva("adulto");\n}\n```',
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "se(${1:condição}) {\n\t${2}\n}",
  },
  {
    label: "senão",
    detail: "senão { } / senão se(condição) { }",
    docs: 'Ramo **senão** (else / else if).\n\n```nd\nse(x > 0) {\n    escreva("positivo");\n} senão se(x < 0) {\n    escreva("negativo");\n} senão {\n    escreva("zero");\n}\n```',
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "senão {\n\t${1}\n}",
  },
  {
    label: "enquanto",
    detail: "enquanto(condição) { }",
    docs: "Ciclo **enquanto** (while).\n\n```nd\nenquanto(índice < 5) {\n    escreva(índice);\n    índice:número += 1;\n}\n```",
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "enquanto(${1:condição}) {\n\t${2}\n}",
  },
  {
    label: "para",
    detail: "para(init, condição, actualização) { }",
    docs: "Ciclo **para** (for). Os três argumentos são separados por vírgula.\n\n```nd\npara(número i = 0, i < 5, i++) {\n    escreva(i);\n}\n```",
    kind: vscode.CompletionItemKind.Snippet,
    snippet:
      "para(número ${1:i} = ${2:0}, ${1:i} < ${3:10}, ${1:i}++) {\n\t${4}\n}",
  },
  {
    label: "escolha",
    detail: "escolha(expr) { caso / contrário }",
    docs: 'Estrutura de seleção **escolha** (switch).\n\n```nd\nescolha(dia) {\n    caso(1) { escreva("Segunda"); }\n    caso(2) { escreva("Terça"); }\n    contrário { escreva("Outro dia"); }\n}\n```',
    kind: vscode.CompletionItemKind.Snippet,
    snippet:
      "escolha(${1:expressão}) {\n\tcaso(${2:valor}) { ${3} }\n\tcontrário { ${4} }\n}",
  },
  {
    label: "caso",
    detail: "caso(valor) { }",
    docs: 'Declara um **caso** dentro de `escolha`.\n\n```nd\ncaso(1) { escreva("um"); }\n```',
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "caso(${1:valor}) { ${2} }",
  },
  {
    label: "contrário",
    detail: "contrário { }",
    docs: "Ramo **contrário** executado quando nenhum `caso` coincide (default).",
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "contrário { ${1} }",
  },
  {
    label: "tentar",
    detail: "tentar { } errar { } final { }",
    docs: 'Bloco **tentar / errar / final** (try / catch / finally).\n\n```nd\ntentar {\n    escreva("A tentar...");\n} errar {\n    escreva("Algo correu mal.");\n} final {\n    escreva("Sempre executa.");\n}\n```',
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "tentar {\n\t${1}\n} errar {\n\t${2}\n} final {\n\t${3}\n}",
  },
  {
    label: "errar",
    detail: "errar { }",
    docs: "Bloco de **erro** executado quando ocorre uma excepção (catch).",
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "errar {\n\t${1}\n}",
  },
  {
    label: "final",
    detail: "final { }",
    docs: "Bloco **final** — executa sempre, com ou sem erro (finally).",
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "final {\n\t${1}\n}",
  },
  {
    label: "classe",
    detail: "classe Nome { construtor { } função … }",
    docs: 'Declara uma **classe** com construtor e métodos.\n\n```nd\nclasse Animal {\n    construtor {\n        público texto nome;\n        privado número idade;\n    }\n\n    função falar() {\n        escreva(este.nome, "faz um som.");\n    }\n}\n\nobjecto cão = criar Animal("Rex", 3);\n```',
    kind: vscode.CompletionItemKind.Snippet,
    snippet:
      "classe ${1:Nome} {\n\tconstrutor {\n\t\t${2:público texto nome;}\n\t}\n\n\t${3}\n}",
  },
  {
    label: "construtor",
    detail: "construtor { }",
    docs: "Estrutura que permite declarar **atributos** numa classe.\n\n```nd\nconstrutor {\n    público texto nome;\n    privado número idade;\n}\n```",
    kind: vscode.CompletionItemKind.Snippet,
    snippet: "construtor {\n\t${1:público texto nome;}\n}",
  },
];
