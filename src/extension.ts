import * as vscode from "vscode";
import * as path from "path";
import { registerIntelliSense } from "./providers/intellisense";
import { EXTENSION } from "./constants";

let enideTerminal: vscode.Terminal | undefined;

export async function activate(context: vscode.ExtensionContext) {
  await registerIntelliSense(context);

  context.subscriptions.push(
    vscode.window.onDidCloseTerminal((closed) => {
      if (closed === enideTerminal) {
        enideTerminal = undefined;
      }
    }),
  );

  const runCommand = vscode.commands.registerCommand("enide.run", () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showErrorMessage("No open file.");
      return;
    }

    const filePath = editor.document.fileName;
    if (!filePath.endsWith(`.${EXTENSION.file}`)) {
      vscode.window.showWarningMessage(
        `This command only works with .${EXTENSION.file} files.`,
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
      if (!enideTerminal) {
        enideTerminal = vscode.window.createTerminal({
          name: "ENIDE",
          cwd: workspaceFolder ?? path.dirname(filePath),
        });
      }

      enideTerminal.show();
      enideTerminal.sendText(`enide ${relativePath}`);
    });
  });

  context.subscriptions.push(runCommand);
}

export function deactivate() {}
