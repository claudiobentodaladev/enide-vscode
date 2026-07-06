import * as vscode from "vscode";
import * as path from "path";
import { registerIntelliSense } from "./providers/intellisense";
import { EXTENSION } from "./constants";
import { setUtf88Enabled } from "./providers/enide-grammar/languages/utils/unicodeNormalize";

let enideTerminal: vscode.Terminal | undefined;
let utf88StatusBarItem: vscode.StatusBarItem;

const UTF88_STATE_KEY = "enide.utf88Enabled";
const UTF88_DEFAULT = false;

function updateUtf88StatusBarText(enabled: boolean) {
  utf88StatusBarItem.text = enabled ? "$(check) utf8-8" : "$(circle-slash) utf8-8";
  utf88StatusBarItem.tooltip = enabled
    ? "utf8-8: ON — click to disable Unicode normalization"
    : "utf8-8: OFF — click to enable Unicode normalization";
}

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

  // --- "utf8-8" status bar toggle ---
  const initialUtf88 = context.globalState.get<boolean>(
    UTF88_STATE_KEY,
    UTF88_DEFAULT,
  );
  setUtf88Enabled(initialUtf88);

  utf88StatusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    100,
  );
  utf88StatusBarItem.command = "enide.toggleUtf88";
  updateUtf88StatusBarText(initialUtf88);
  utf88StatusBarItem.show();

  const toggleUtf88Command = vscode.commands.registerCommand(
    "enide.toggleUtf88",
    async () => {
      const current = context.globalState.get<boolean>(
        UTF88_STATE_KEY,
        UTF88_DEFAULT,
      );
      const next = !current;

      await context.globalState.update(UTF88_STATE_KEY, next);
      setUtf88Enabled(next);
      updateUtf88StatusBarText(next);
    },
  );

  context.subscriptions.push(utf88StatusBarItem, toggleUtf88Command);
}

export function deactivate() {}
