import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export const ACCESS_MODIFIERS: KwDef[] = [
  {
    label: "privado",
    detail: "modificador privado",
    docs: "Atributo **privado** — acessível apenas dentro da classe.",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "público",
    detail: "modificador público",
    docs: "Atributo **público** — acessível de qualquer lugar.",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "protegido",
    detail: "modificador protegido",
    docs: "Atributo **protegido** — acessível na classe e subclasses.",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "lerApenas",
    detail: "modificador lerApenas",
    docs: "Atributo **lerApenas** — valor só pode ser atribuído uma vez (readonly).",
    kind: vscode.CompletionItemKind.Keyword,
  },
  {
    label: "estatico",
    detail: "modificador estatico",
    docs: "Atributo **estatico** — pertence à classe, não à instância (static).",
    kind: vscode.CompletionItemKind.Keyword,
  },
];
