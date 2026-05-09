"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const formatter_1 = require("./formatter");
function activate(context) {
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
    const formatter = vscode.languages.registerDocumentFormattingEditProvider({ language: "enide" }, {
        provideDocumentFormattingEdits(document) {
            const config = vscode.workspace.getConfiguration("editor", document.uri);
            const tabSize = config.get("tabSize", 4);
            const source = document.getText();
            const formatted = (0, formatter_1.formatEnide)(source, tabSize);
            if (formatted === source) {
                return [];
            }
            const fullRange = new vscode.Range(document.positionAt(0), document.positionAt(source.length));
            return [vscode.TextEdit.replace(fullRange, formatted)];
        },
    });
    const formatOnSave = vscode.workspace.onWillSaveTextDocument((event) => {
        if (event.document.languageId !== "enide") {
            return;
        }
        const config = vscode.workspace.getConfiguration("editor", event.document.uri);
        if (!config.get("formatOnSave", false)) {
            return;
        }
        const tabSize = config.get("tabSize", 4);
        const source = event.document.getText();
        const formatted = (0, formatter_1.formatEnide)(source, tabSize);
        if (formatted === source) {
            return;
        }
        const fullRange = new vscode.Range(event.document.positionAt(0), event.document.positionAt(source.length));
        event.waitUntil(Promise.resolve([vscode.TextEdit.replace(fullRange, formatted)]));
    });
    context.subscriptions.push(runCommand, formatter, formatOnSave);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map