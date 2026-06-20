"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const path = require("path");
const intellisense_1 = require("./providers/intellisense");
function activate(context) {
    // ─────────────────────────────────────────────────────────────────
    // INICIALIZAÇÃO DO INTELLISENSE
    // ─────────────────────────────────────────────────────────────────
    (0, intellisense_1.registerIntelliSense)(context);
    // ─────────────────────────────────────────────────────────────────
    // COMANDO DE EXECUÇÃO (Sem gestão de estado do terminal)
    // ─────────────────────────────────────────────────────────────────
    const runCommand = vscode.commands.registerCommand("enide.run", () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage("No open file.");
            return;
        }
        const filePath = editor.document.fileName;
        if (!filePath.endsWith(".nd")) {
            vscode.window.showWarningMessage("This command only works with .nd files.");
            return;
        }
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
        const relativePath = (workspaceFolder
            ? path.relative(workspaceFolder, filePath)
            : path.basename(filePath)).replace(/\\/g, "/");
        editor.document.save().then(() => {
            // Cria e usa o terminal directamente sem o gerir globalmente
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
function deactivate() { }
//# sourceMappingURL=extension.js.map