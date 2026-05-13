import * as vscode from "vscode";
import { formatEnide } from "./formatter";

export function activate(context: vscode.ExtensionContext) {
  const runCommand = vscode.commands.registerCommand("enide.run", () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) return;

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
        return applyFormat(document);
      },
    },
  );

  const formatOnSave = vscode.workspace.onWillSaveTextDocument((event) => {
    if (event.document.languageId !== "enide") return;

    const config = vscode.workspace.getConfiguration(
      "editor",
      event.document.uri,
    );
    if (!config.get<boolean>("formatOnSave", false)) return;

    const edits = applyFormat(event.document);
    if (edits.length > 0) {
      event.waitUntil(Promise.resolve(edits));
    }
  });

  let debounceTimer: ReturnType<typeof setTimeout> | undefined;

  const autoFormat = vscode.workspace.onDidChangeTextDocument((event) => {
    const document = event.document;
    if (document.languageId !== "enide") return;

    const enideConfig = vscode.workspace.getConfiguration("enide");
    const enabled = enideConfig.get<boolean>("autoFormat", true);

    if (!enabled) return;

    const delay = enideConfig.get<number>("autoFormatDelay", 2000);

    if (debounceTimer !== undefined) {
      clearTimeout(debounceTimer);
    }

    debounceTimer = setTimeout(() => {
      debounceTimer = undefined;

      const editor = vscode.window.activeTextEditor;
      if (!editor || editor.document !== document) return;

      const edits = applyFormat(document);
      if (edits.length === 0) return;

      editor.edit((editBuilder) => {
        for (const edit of edits) {
          editBuilder.replace(edit.range, edit.newText);
        }
      });
    }, delay);
  });

  context.subscriptions.push(runCommand, formatter, formatOnSave, autoFormat);
}

export function deactivate() {}

function applyFormat(document: vscode.TextDocument): vscode.TextEdit[] {
  const config = vscode.workspace.getConfiguration("editor", document.uri);
  const tabSize = config.get<number>("tabSize", 4);
  const source = document.getText();
  const formatted = formatEnide(source, tabSize);

  if (formatted === source) return [];

  const fullRange = new vscode.Range(
    document.positionAt(0),
    document.positionAt(source.length),
  );

  return [vscode.TextEdit.replace(fullRange, formatted)];
}
