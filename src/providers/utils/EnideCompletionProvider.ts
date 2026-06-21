import * as vscode from "vscode";

import { toCompletionItem } from "./toCompletionItem";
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
