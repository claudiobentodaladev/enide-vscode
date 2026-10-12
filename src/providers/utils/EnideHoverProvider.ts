import * as vscode from "vscode";

import { LanguageGrammar } from "../../interfaces";
import { GrammarResolver } from "../grammarResolver";

import { KwDef } from "../interfaces/keywordDef.interface";
import { INCLUDES } from "../itens/includes.item";
import { LANGUAGE_ITEMS } from "./allItems";
import { Normalize, isUtf8Enabled } from "../../utils/languages/unicodeNormalize";
import { isInsideStringOrComment } from "./codeContext";

const WORD_PATTERN = /[#\p{L}\p{N}_]+/gu;

interface Index {
  exact: Map<string, KwDef>;
  folded: Map<string, KwDef>;
}

function buildIndex(Grammar: LanguageGrammar | undefined): Index {
  const exact = new Map<string, KwDef>();
  const folded = new Map<string, KwDef>();

  // `#include` first so a library description never hides it
  for (const kw of [...INCLUDES(Grammar), ...LANGUAGE_ITEMS(Grammar)]) {
    const key = kw.label.startsWith("#") ? kw.label.split("<")[0] : kw.label;

    // first definition wins (e.g. `array` is the type, not the library)
    if (!exact.has(key)) exact.set(key, kw);
    if (!folded.has(key.toLowerCase())) folded.set(key.toLowerCase(), kw);
  }

  return { exact, folded };
}

export class EnideHoverProvider implements vscode.HoverProvider {
  private readonly indexCache = new Map<string, Index>();

  constructor(private readonly resolver: GrammarResolver) {}

  private getIndex(document: vscode.TextDocument): Index {
    const grammar = this.resolver(document);
    const key = `${grammar?.language ?? "__none"}::${isUtf8Enabled() ? "1" : "0"}`;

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
    if (!range) return undefined;

    // words inside "strings" and comments are text, not ENIDE
    const before = document.getText(
      new vscode.Range(new vscode.Position(0, 0), range.start),
    );
    if (isInsideStringOrComment(before)) return undefined;

    const word = Normalize(document.getText(range));

    const index = this.getIndex(document);
    // library names are case sensitive (`Sqrt`, `PI`): try the exact word first
    const kw = index.exact.get(word) ?? index.folded.get(word.toLowerCase());
    if (!kw) return undefined;

    const md = new vscode.MarkdownString("", true);
    md.appendMarkdown(`### \`${kw.label}\`\n`);
    if (kw.detail) md.appendMarkdown(`*${kw.detail}*\n\n`);
    md.appendMarkdown(kw.docs);

    return new vscode.Hover(md, range);
  }
}
