import * as vscode from "vscode";

import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";
import { GrammarResolver } from "../grammarResolver";

import { KwDef } from "../interfaces/keywordDef.interface";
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
import {
  Normalize,
  isUtf88Enabled,
} from "../enide-grammar/languages/utils/unicodeNormalize";

const WORD_PATTERN = /[#\wÀ-ÖØ-öø-ÿ]+/g;

function buildIndex(Grammar: LanguageGrammar | undefined): Map<string, KwDef> {
  const allItems: KwDef[] = [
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
    ...INCLUDES(Grammar),
  ];

  return new Map<string, KwDef>(
    allItems.map((kw) => {
      const key = kw.label.startsWith("#") ? kw.label.split("<")[0] : kw.label;
      return [key, kw];
    }),
  );
}

export class EnideHoverProvider implements vscode.HoverProvider {
  private readonly indexCache = new Map<string, Map<string, KwDef>>();

  constructor(private readonly resolver: GrammarResolver) {}

  private getIndex(document: vscode.TextDocument): Map<string, KwDef> {
    const grammar = this.resolver(document);
    const key = `${grammar?.language ?? "__none"}::${isUtf88Enabled() ? "1" : "0"}`;

    if (!this.indexCache.has(key)) {
      this.indexCache.set(key, buildIndex(grammar));
    }

    return this.indexCache.get(key)!;
  }

  provideHover(
    document: vscode.TextDocument,
    position: vscode.Position,
  ): vscode.Hover | undefined {
    const range = document.getWordRangeAtPosition(position, WORD_PATTERN);
    if (!range) {
      return undefined;
    }

    const rawWord = document.getText(range);

    const word = Normalize(rawWord.toLowerCase());

    const index = this.getIndex(document);
    const kw = index.get(word);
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
