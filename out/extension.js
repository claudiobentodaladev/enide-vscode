"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const formatter_1 = require("./formatter");
function activate(context) {
    const runCommand = vscode.commands.registerCommand("enide.run", () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor)
            return;
        const filePath = editor.document.fileName;
        const terminal = vscode.window.createTerminal("ENIDE");
        terminal.show();
        terminal.sendText(`enide "${filePath}"`);
    });
    const formatter = vscode.languages.registerDocumentFormattingEditProvider({ language: "enide" }, {
        provideDocumentFormattingEdits(document) {
            return applyFormat(document);
        },
    });
    const formatOnSave = vscode.workspace.onWillSaveTextDocument((event) => {
        if (event.document.languageId !== "enide")
            return;
        const config = vscode.workspace.getConfiguration("editor", event.document.uri);
        if (!config.get("formatOnSave", false))
            return;
        const edits = applyFormat(event.document);
        if (edits.length > 0) {
            event.waitUntil(Promise.resolve(edits));
        }
    });
    let debounceTimer;
    const autoFormat = vscode.workspace.onDidChangeTextDocument((event) => {
        const document = event.document;
        if (document.languageId !== "enide")
            return;
        const enideConfig = vscode.workspace.getConfiguration("enide");
        const enabled = enideConfig.get("autoFormat", true);
        if (!enabled)
            return;
        const delay = enideConfig.get("autoFormatDelay", 2000);
        if (debounceTimer !== undefined) {
            clearTimeout(debounceTimer);
        }
        debounceTimer = setTimeout(() => {
            debounceTimer = undefined;
            const editor = vscode.window.activeTextEditor;
            if (!editor || editor.document !== document)
                return;
            const edits = applyFormat(document);
            if (edits.length === 0)
                return;
            editor.edit((editBuilder) => {
                for (const edit of edits) {
                    editBuilder.replace(edit.range, edit.newText);
                }
            });
        }, delay);
    });
    context.subscriptions.push(runCommand, formatter, formatOnSave, autoFormat);
}
function deactivate() { }
function applyFormat(document) {
    const config = vscode.workspace.getConfiguration("editor", document.uri);
    const tabSize = config.get("tabSize", 4);
    const source = document.getText();
    const formatted = (0, formatter_1.formatEnide)(source, tabSize);
    if (formatted === source)
        return [];
    const fullRange = new vscode.Range(document.positionAt(0), document.positionAt(source.length));
    return [vscode.TextEdit.replace(fullRange, formatted)];
}
//# sourceMappingURL=extension.js.map