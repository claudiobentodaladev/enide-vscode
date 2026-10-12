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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const constants_1 = require("./constants");
const config_1 = __importDefault(require("./core/config"));
const intellisense_1 = require("./providers/intellisense");
const unicodeNormalize_1 = require("./utils/languages/unicodeNormalize");
let enideTerminal;
/** Wraps the argument in double quotes only when the shell would split or expand it. */
function quoteArg(arg) {
    if (/^[\w@%+=:,./-]+$/.test(arg))
        return arg;
    return `"${arg.replace(/(["\\$`])/g, "\\$1")}"`;
}
const UTF88_STATE_KEY = "enide.utf88Enabled";
const UTF88_DEFAULT = false;
async function setUtf88Context(enabled) {
    await vscode.commands.executeCommand("setContext", UTF88_STATE_KEY, enabled);
}
async function activate(context) {
    const initialUtf88 = context.globalState.get(UTF88_STATE_KEY, UTF88_DEFAULT);
    (0, unicodeNormalize_1.setUtf8Enabled)(initialUtf88);
    await setUtf88Context(initialUtf88);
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
            enideTerminal.sendText(`${config_1.default.name} ${quoteArg(relativePath)}${(0, unicodeNormalize_1.isUtf8Enabled)() ? "" : ` ${config_1.default.unicode["UTF-8"]}`}`);
        });
    });
    context.subscriptions.push(runCommand);
    const toggleUtf88 = async () => {
        const current = context.globalState.get(UTF88_STATE_KEY, UTF88_DEFAULT);
        const next = !current;
        await context.globalState.update(UTF88_STATE_KEY, next);
        (0, unicodeNormalize_1.setUtf8Enabled)(next);
        (0, intellisense_1.clearGrammarCache)();
        await setUtf88Context(next);
    };
    context.subscriptions.push(vscode.commands.registerCommand("enide.toggleUtf88On", toggleUtf88), vscode.commands.registerCommand("enide.toggleUtf88Off", toggleUtf88));
}
function deactivate() { }
//# sourceMappingURL=extension.js.map