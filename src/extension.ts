import * as vscode from "vscode";
import * as path from "path";
import { registerIntelliSense } from "./providers/intellisense";

export function activate(context: vscode.ExtensionContext) {
  registerIntelliSense(context);

  const runCommand = vscode.commands.registerCommand("enide.run", () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showErrorMessage("No open file.");
      return;
    }

    const filePath = editor.document.fileName;
    if (!filePath.endsWith(".nd")) {
      vscode.window.showWarningMessage(
        "This command only works with .nd files.",
      );
      return;
    }

    const workspaceFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;

    const relativePath = (
      workspaceFolder
        ? path.relative(workspaceFolder, filePath)
        : path.basename(filePath)
    ).replace(/\\/g, "/");

    editor.document.save().then(() => {
      const terminal = vscode.window.createTerminal({
        name: "ENIDE",
        cwd: workspaceFolder ?? path.dirname(filePath),
      });

      terminal.show();
      terminal.sendText(`enide ${relativePath}`);
    });
  });

  context.subscriptions.push(runCommand);
}

export function deactivate() {}
