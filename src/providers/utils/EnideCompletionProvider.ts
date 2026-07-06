import * as vscode from "vscode";

import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";
import { GrammarResolver } from "../grammarResolver";

import { toCompletionItem } from "./toCompletionItem";
import { isUtf88Enabled } from "../enide-grammar/languages/utils/unicodeNormalize";
import { ACCESS_MODIFIERS } from "../itens/acessModifiers.item";
import { BUILTINS } from "../itens/builtins.item";
import { INCLUDES } from "../itens/includes.item";
import { SENTENCES } from "../itens/sentences.tem";
import { SPECIAL_VALUES } from "../itens/specialValues.item";
import { TYPES } from "../itens/types.item";
import { WORDS } from "../itens/words.item";
import { DATE_LIB } from "../itens/libraries/date.lib";
import { MATH_LIB } from "../itens/libraries/math.lib";
import { STANDARD_LIB } from "../itens/libraries/standard.lib";
import { STRING_LIB } from "../itens/libraries/string.lib";

interface LanguageItems {
  general: vscode.CompletionItem[];
  includes: vscode.CompletionItem[];
}

function buildItems(Grammar: LanguageGrammar | undefined): LanguageItems {
  return {
    includes: INCLUDES(Grammar).map(toCompletionItem),
    general: [
      ...TYPES(Grammar),
      ...SENTENCES(Grammar),
      ...BUILTINS(Grammar),
      ...SPECIAL_VALUES(Grammar),
      ...WORDS(Grammar),
      ...ACCESS_MODIFIERS(Grammar),
      ...MATH_LIB(Grammar),
      ...STRING_LIB(Grammar),
      ...DATE_LIB(Grammar),
      ...STANDARD_LIB(Grammar),
    ].map(toCompletionItem),
  };
}

export class EnideCompletionProvider implements vscode.CompletionItemProvider {
  private readonly itemCache = new Map<string, LanguageItems>();

  constructor(private readonly resolver: GrammarResolver) {}

  private getItems(document: vscode.TextDocument): LanguageItems {
    const grammar = this.resolver(document);
    const key = `${grammar?.language ?? "__none"}::${isUtf88Enabled() ? "1" : "0"}`;

    if (!this.itemCache.has(key)) {
      this.itemCache.set(key, buildItems(grammar));
    }

    return this.itemCache.get(key)!;
  }

  provideCompletionItems(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.CompletionItem[] {
    const linePrefix = document
      .lineAt(position)
      .text.substring(0, position.character);

    const items = this.getItems(document);

    if (/^\s*#/.test(linePrefix)) {
      return items.includes;
    }

    return items.general;
  }
}
