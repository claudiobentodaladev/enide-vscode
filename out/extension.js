"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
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
    context.subscriptions.push(runCommand);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map