import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const runCommand = vscode.commands.registerCommand("enide.run", () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) return;

    const filePath = editor.document.fileName;
    const terminal = vscode.window.createTerminal("ENIDE");
    terminal.show();
    terminal.sendText(`enide "${filePath}"`);
  });

  context.subscriptions.push(runCommand);
}

export function deactivate() {}