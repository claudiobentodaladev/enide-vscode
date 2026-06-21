import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";

export const INCLUDES: KwDef[] = [
  {
    label: "#incluir<portugues.lang>",
    detail: "pacote de idioma Português",
    docs: "Carrega o pacote de idioma **Português**.\nObrigatório em todos os ficheiros ENIDE.",
    kind: vscode.CompletionItemKind.Module,
    insertText: "#incluir<portugues.lang>;",
  },
  {
    label: "#incluir<matematica.lib>",
    detail: "biblioteca matemática",
    docs: "Activa `Raiz`, `Potência`, `Maximo`, `Minimo`, `PI`, etc.",
    kind: vscode.CompletionItemKind.Module,
    insertText: "#incluir<matematica.lib>;",
  },
  {
    label: "#incluir<data.lib>",
    detail: "biblioteca de data e hora",
    docs: "Activa `Agora`, `Ano`, `Mês`, `DiaMês`, `Hora`, etc.",
    kind: vscode.CompletionItemKind.Module,
    insertText: "#incluir<data.lib>;",
  },
  {
    label: "#incluir<texto.lib>",
    detail: "biblioteca de texto",
    docs: "Activa `Tamanho`, `Maiúsculo`, `Minúsculo`, `Incluí`, `Repetir`.",
    kind: vscode.CompletionItemKind.Module,
    insertText: "#incluir<texto.lib>;",
  },
];
