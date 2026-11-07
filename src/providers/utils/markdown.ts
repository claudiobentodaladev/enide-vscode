import * as vscode from "vscode";

export function esc(value: string): string {
  return value.replace(/[\\`*_{}\[\]()#+\-.!]/g, "\\$&");
}

export function doc(
  summary: string,
  example: string,
  note?: string,
): vscode.MarkdownString {
  const blocks: string[] = [`**${summary}**`, "", "```enide", example, "```"];

  if (note) blocks.push("", note);

  return new vscode.MarkdownString(blocks.join("\n"));
}
