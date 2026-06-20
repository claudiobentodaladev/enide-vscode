import * as vscode from "vscode";

import { SIG_INDEX } from "./signatures";
import { toCompletionItem } from "./toCompletionItem";
import { ACCESS_MODIFIERS } from "./itens/acessModifiers.item";
import { BUILTINS } from "./itens/builtins.item";
import { INCLUDES } from "./itens/includes.item";
import { SENTENCES } from "./itens/sentences.tem";
import { SPECIAL_VALUES } from "./itens/specialValues.item";
import { TYPES } from "./itens/types.item";
import { WORDS } from "./itens/words.item";
import { DATE_LIB } from "./itens/libraries/date.lib";
import { MATH_LIB } from "./itens/libraries/math.lib";
import { STANDARD_LIB } from "./itens/libraries/standard.lib";
import { STRING_LIB } from "./itens/libraries/string.lib";

const ENIDE_LANGUAGE_ID = "enide";

export interface KwDef {
  label: string;
  detail: string;
  docs: string;
  kind: vscode.CompletionItemKind;
  snippet?: string;
  insertText?: string;
}

const ALL_ITEMS: KwDef[] = [
  ...TYPES,
  ...SENTENCES,
  ...BUILTINS,
  ...SPECIAL_VALUES,
  ...WORDS,
  ...ACCESS_MODIFIERS,
  ...MATH_LIB,
  ...STRING_LIB,
  ...DATE_LIB,
  ...STANDARD_LIB,
  ...INCLUDES,
];

export class EnideCompletionProvider implements vscode.CompletionItemProvider {
  private readonly generalItems: vscode.CompletionItem[];
  private readonly includeItems: vscode.CompletionItem[];

  constructor() {
    this.includeItems = INCLUDES.map(toCompletionItem);

    this.generalItems = [
      ...TYPES,
      ...SENTENCES,
      ...BUILTINS,
      ...SPECIAL_VALUES,
      ...WORDS,
      ...ACCESS_MODIFIERS,
      ...MATH_LIB,
      ...STRING_LIB,
      ...DATE_LIB,
      ...STANDARD_LIB,
    ].map(toCompletionItem);
  }

  provideCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.CompletionItem[] {
    const linePrefix = document
      .lineAt(position)
      .text.substring(0, position.character);

    if (/^\s*#/.test(linePrefix)) {
      return this.includeItems;
    }

    return this.generalItems;
  }
}

const HOVER_INDEX = new Map<string, KwDef>(
  ALL_ITEMS.map((kw) => [kw.label, kw]),
);

const WORD_PATTERN = /[\wÀ-ÖØ-öø-ÿ#]+/g;

export class EnideHoverProvider implements vscode.HoverProvider {
  provideHover(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.Hover | undefined {
    const range = document.getWordRangeAtPosition(position, WORD_PATTERN);
    if (!range) {
      return undefined;
    }

    const word = document.getText(range);
    const kw = HOVER_INDEX.get(word);
    if (!kw) {
      return undefined;
    }

    const md = new vscode.MarkdownString("", true);
    md.appendMarkdown(`### \`${kw.label}\`\n`);
    md.appendMarkdown(`*${kw.detail}*\n\n`);
    md.appendMarkdown(kw.docs);

    return new vscode.Hover(md, range);
  }
}

export class EnideSignatureHelpProvider
  implements vscode.SignatureHelpProvider
{
  provideSignatureHelp(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.SignatureHelp | undefined {
    const prefix = document
      .lineAt(position)
      .text.substring(0, position.character);

    const match = prefix.match(/([\wÀ-ÖØ-öø-ÿ]+)\s*\([^)]*$/);
    if (!match) {
      return undefined;
    }

    const funcName = match[1];
    const sigInfo = SIG_INDEX.get(funcName);
    if (!sigInfo) {
      return undefined;
    }

    const argsStr = prefix.substring(prefix.lastIndexOf("(") + 1);
    const activeParam = Math.min(
      (argsStr.match(/,/g) ?? []).length,
      sigInfo.parameters.length - 1,
    );

    const help = new vscode.SignatureHelp();
    help.signatures = [sigInfo];
    help.activeSignature = 0;
    help.activeParameter = activeParam;
    return help;
  }
}

export function registerIntelliSense(context: vscode.ExtensionContext): void {
  const selector: vscode.DocumentSelector = [
    { scheme: "file", language: ENIDE_LANGUAGE_ID },
    { scheme: "untitled", language: ENIDE_LANGUAGE_ID },
  ];

  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(
      selector,
      new EnideCompletionProvider(),
      "#",
      ".",
      "<",
    ),

    vscode.languages.registerHoverProvider(selector, new EnideHoverProvider()),

    vscode.languages.registerSignatureHelpProvider(
      selector,
      new EnideSignatureHelpProvider(),
      "(",
      ",",
    ),
  );
}
