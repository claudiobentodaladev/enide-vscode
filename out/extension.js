"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const intellisense_1 = require("./providers/intellisense");
const constants_1 = require("./constants");
const unicodeNormalize_1 = require("./providers/enide-grammar/languages/utils/unicodeNormalize");
let enideTerminal;
let utf88StatusBarItem;
const UTF88_STATE_KEY = "enide.utf88Enabled";
const UTF88_DEFAULT = false;
function updateUtf88StatusBarText(enabled) {
    utf88StatusBarItem.text = enabled ? "$(check) utf8-8" : "$(circle-slash) utf8-8";
    utf88StatusBarItem.tooltip = enabled
        ? "utf8-8: ON — click to disable Unicode normalization"
        : "utf8-8: OFF — click to enable Unicode normalization";
}
async function activate(context) {
    await (0, intellisense_1.registerIntelliSense)(context);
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
        if (!filePath.endsWith(`.${constants_1.EXTENSION.file}`)) {
            vscode.window.showWarningMessage(`This command only works with .${constants_1.EXTENSION.file} files.`);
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
    // --- "utf8-8" status bar toggle ---
    const initialUtf88 = context.globalState.get(UTF88_STATE_KEY, UTF88_DEFAULT);
    (0, unicodeNormalize_1.setUtf88Enabled)(initialUtf88);
    utf88StatusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    utf88StatusBarItem.command = "enide.toggleUtf88";
    updateUtf88StatusBarText(initialUtf88);
    utf88StatusBarItem.show();
    const toggleUtf88Command = vscode.commands.registerCommand("enide.toggleUtf88", async () => {
        const current = context.globalState.get(UTF88_STATE_KEY, UTF88_DEFAULT);
        const next = !current;
        await context.globalState.update(UTF88_STATE_KEY, next);
        (0, unicodeNormalize_1.setUtf88Enabled)(next);
        updateUtf88StatusBarText(next);
    });
    context.subscriptions.push(utf88StatusBarItem, toggleUtf88Command);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map