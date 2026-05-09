import * as vscode from "vscode";
import { formatEnide } from "./formatter";

export function activate(context: vscode.ExtensionContext) {
  const runCommand = vscode.commands.registerCommand("enide.run", () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }

    const filePath = editor.document.fileName;
    const terminal = vscode.window.createTerminal("ENIDE");
    terminal.show();
    terminal.sendText(`enide "${filePath}"`);
  });

  const formatter = vscode.languages.registerDocumentFormattingEditProvider(
    { language: "enide" },
    {
      provideDocumentFormattingEdits(
        document: vscode.TextDocument,
      ): vscode.TextEdit[] {
        const config = vscode.workspace.getConfiguration(
          "editor",
          document.uri,
        );
        const tabSize = config.get<number>("tabSize", 4);

        const source = document.getText();
        const formatted = formatEnide(source, tabSize);

        if (formatted === source) {
          return [];
        }

        const fullRange = new vscode.Range(
          document.positionAt(0),
          document.positionAt(source.length),
        );

        return [vscode.TextEdit.replace(fullRange, formatted)];
      },
    },
  );

  const formatOnSave = vscode.workspace.onWillSaveTextDocument((event) => {
    if (event.document.languageId !== "enide") {
      return;
    }

    const config = vscode.workspace.getConfiguration(
      "editor",
      event.document.uri,
    );
    if (!config.get<boolean>("formatOnSave", false)) {
      return;
    }

    const tabSize = config.get<number>("tabSize", 4);
    const source = event.document.getText();
    const formatted = formatEnide(source, tabSize);

    if (formatted === source) {
      return;
    }

    const fullRange = new vscode.Range(
      event.document.positionAt(0),
      event.document.positionAt(source.length),
    );

    event.waitUntil(
      Promise.resolve([vscode.TextEdit.replace(fullRange, formatted)]),
    );
  });

  context.subscriptions.push(runCommand, formatter, formatOnSave);
}

export function deactivate() {}
