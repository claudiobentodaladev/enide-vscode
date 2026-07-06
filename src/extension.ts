import * as vscode from "vscode";
import * as path from "path";
import { EXTENSION } from "./constants";
import {
  registerIntelliSense,
  clearGrammarCache,
} from "./providers/intellisense";
import {
  setUtf8Enabled,
  isUtf8Enabled,
} from "./providers/enide-grammar/languages/utils/unicodeNormalize";

let enideTerminal: vscode.Terminal | undefined;

const UTF88_STATE_KEY = "enide.utf88Enabled";
const UTF88_DEFAULT = false;

async function setUtf88Context(enabled: boolean): Promise<void> {
  await vscode.commands.executeCommand("setContext", UTF88_STATE_KEY, enabled);
}

export async function activate(context: vscode.ExtensionContext) {
  const initialUtf88 = context.globalState.get<boolean>(
    UTF88_STATE_KEY,
    UTF88_DEFAULT,
  );
  setUtf8Enabled(initialUtf88);
  await setUtf88Context(initialUtf88);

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
      enideTerminal.sendText(
        `enide ${relativePath}${isUtf8Enabled() ? "" : " utf-8"}`,
      );
    });
  });

  context.subscriptions.push(runCommand);

  const toggleUtf88 = async () => {
    const current = context.globalState.get<boolean>(
      UTF88_STATE_KEY,
      UTF88_DEFAULT,
    );
    const next = !current;

    await context.globalState.update(UTF88_STATE_KEY, next);
    setUtf8Enabled(next);
    clearGrammarCache();
    await setUtf88Context(next);
  };

  context.subscriptions.push(
    vscode.commands.registerCommand("enide.toggleUtf88On", toggleUtf88),
    vscode.commands.registerCommand("enide.toggleUtf88Off", toggleUtf88),
  );
}

export function deactivate() {}
