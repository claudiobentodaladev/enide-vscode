import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";

export const DATE_LIB: KwDef[] = [
  {
    label: "Agora",
    detail: "Agora()",
    docs: "Retorna a data e hora **actual**.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Agora()",
  },
  {
    label: "Ano",
    detail: "Ano(data)",
    docs: "Extrai o **ano** de uma data.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Ano(${1:data})",
  },
  {
    label: "Mês",
    detail: "Mês(data)",
    docs: "Extrai o **mês** de uma data.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Mês(${1:data})",
  },
  {
    label: "DiaMês",
    detail: "DiaMês(data)",
    docs: "Extrai o **dia do mês** de uma data.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "DiaMês(${1:data})",
  },
  {
    label: "DiaSemana",
    detail: "DiaSemana(data)",
    docs: "Extrai o **dia da semana** de uma data.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "DiaSemana(${1:data})",
  },
  {
    label: "Hora",
    detail: "Hora(data)",
    docs: "Extrai a **hora** de uma data.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Hora(${1:data})",
  },
  {
    label: "Minuto",
    detail: "Minuto(data)",
    docs: "Extrai os **minutos** de uma data.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Minuto(${1:data})",
  },
  {
    label: "Segundo",
    detail: "Segundo(data)",
    docs: "Extrai os **segundos** de uma data.",
    kind: vscode.CompletionItemKind.Function,
    snippet: "Segundo(${1:data})",
  },
];
