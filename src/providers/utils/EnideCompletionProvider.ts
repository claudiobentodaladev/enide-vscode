import * as vscode from "vscode";

import { LanguageGrammar } from "../../interfaces";
import { GrammarResolver } from "../grammarResolver";
import { KwDef } from "../interfaces/keywordDef.interface";

import { toCompletionItem } from "./toCompletionItem";
import { LANGUAGE_ITEMS } from "./allItems";
import { isUtf8Enabled } from "../../utils/languages/unicodeNormalize";
import { INCLUDES, INCLUDE_TARGETS, LANGUAGE_INCLUDES } from "../itens/includes.item";
import { isInsideStringOrComment } from "./codeContext";

interface LanguageItems {
  general: vscode.CompletionItem[];
  includes: vscode.CompletionItem[];
  targets: IncludeTargetItem[];
}

interface IncludeTargetItem {
  file: string;
  item: vscode.CompletionItem;
}

/** `#include<ma`  -> inside the angle brackets of an include */
const INCLUDE_TARGET = /^\s*#\s*[^<\s]*\s*<\s*([^<>;\s]*)$/u;
/** `#inc` -> a line that only has the beginning of an include */
const INCLUDE_START = /^\s*(#[^<\s]*)$/u;
/** `list.`  `this.na`  `3.`  -> member access / decimals: keywords are noise here */
const MEMBER_ACCESS = /[\p{L}\p{N}_\])]\s*\.\s*[\p{L}\p{N}_]*$/u;

function buildItems(grammar: LanguageGrammar | undefined): LanguageItems {
  const includeItems = grammar ? INCLUDES(grammar) : LANGUAGE_INCLUDES();

  return {
    general: LANGUAGE_ITEMS(grammar).map(toCompletionItem),
    includes: includeItems.map(toCompletionItem),
    targets: INCLUDE_TARGETS(grammar).map((target) => {
      const item = new vscode.CompletionItem(
        target.file,
        vscode.CompletionItemKind.File,
      );
      item.detail = target.detail;
      item.documentation = new vscode.MarkdownString(target.docs, true);
      return { file: target.file, item };
    }),
  };
}

export class EnideCompletionProvider implements vscode.CompletionItemProvider {
  private readonly itemCache = new Map<string, LanguageItems>();

  constructor(private readonly resolver: GrammarResolver) {}

  private getItems(document: vscode.TextDocument): LanguageItems {
    const grammar = this.resolver(document);
    const key = `${grammar?.language ?? "__none"}::${isUtf8Enabled() ? "1" : "0"}`;

    if (!this.itemCache.has(key)) {
      this.itemCache.set(key, buildItems(grammar));
    }

    return this.itemCache.get(key)!;
  }

  provideCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.CompletionItem[] | undefined {
    const before = document.getText(
      new vscode.Range(new vscode.Position(0, 0), position),
    );

    // Never suggest inside "strings" or comments.
    if (isInsideStringOrComment(before)) return undefined;

    const linePrefix = document
      .lineAt(position.line)
      .text.substring(0, position.character);

    const items = this.getItems(document);

    // #include<ma|  ->  only the things that can be included
    const target = linePrefix.match(INCLUDE_TARGET);
    if (target) {
      const typedFrom = position.character - target[1].length;
      const range = new vscode.Range(position.line, typedFrom, position.line, position.character);
      const hasClosing = document
        .lineAt(position.line)
        .text.substring(position.character)
        .trimStart()
        .startsWith(">");

      return items.targets.map(({ file, item }) => {
        const copy = new vscode.CompletionItem(file, item.kind);
        copy.detail = item.detail;
        copy.documentation = item.documentation;
        copy.range = range;
        copy.insertText = hasClosing ? file : `${file}>;`;
        return copy;
      });
    }

    // #inc|  ->  whole include lines, replacing what was typed (including "#")
    const start = linePrefix.match(INCLUDE_START);
    if (start) {
      const hash = linePrefix.length - start[1].length;
      const range = new vscode.Range(position.line, hash, position.line, position.character);
      return items.includes.map((item) => {
        item.range = range;
        return item;
      });
    }

    // after "." (members, decimals): nothing sensible to offer
    if (MEMBER_ACCESS.test(linePrefix)) return undefined;

    return items.general;
  }
}

export type { KwDef };
