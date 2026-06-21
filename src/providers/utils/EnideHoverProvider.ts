import * as vscode from "vscode";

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
