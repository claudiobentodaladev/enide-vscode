"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const path = require("path");
let enideTerminal;
function activate(context) {
    context.subscriptions.push(vscode.window.onDidCloseTerminal((closed) => {
        if (closed === enideTerminal) {
            enideTerminal = undefined;
        }
    }));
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
function deactivate() { }
//# sourceMappingURL=extension.js.map