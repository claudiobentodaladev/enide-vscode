import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces";
import { Grammer, listLanguages } from "../../core/languages";
import config from "../../core/config";
import { doc, esc } from "../utils/markdown";

const EXT = config.includes.extension;

export interface IncludeTarget {
  /** Text between the angle brackets, e.g. `math.lib` */
  file: string;
  detail: string;
  docs: string;
}

/** Everything that can go inside `#include<...>;` for a language. */
export const INCLUDE_TARGETS = (
  Grammar: LanguageGrammar | undefined,
): IncludeTarget[] => {
  if (!Grammar) return [];

  const Lib = Grammar.library;

  const libs = [
    Lib.__standard,
    Lib.__math,
    Lib.__string,
    Lib.__date,
    Lib.__array,
    Lib.__time,
  ].map((lib) => ({
    file: `${lib.main.main}.${EXT.library}`,
    detail: lib.main.__description,
    docs: doc(lib.main.__description),
  }));

  return [
    {
      file: `${Grammar.language}.${EXT.language}`,
      detail: "language",
      docs: doc(Grammar.include.__description),
    },
    ...libs,
    {
      file: `module.${EXT.file}`,
      detail: "module",
      docs: doc(Grammar.include.__description),
    },
  ];
};

/** Full `#include<...>;` lines for the current language. */
export const INCLUDES = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const include = Grammar.include.main;

  return INCLUDE_TARGETS(Grammar).map((target) => {
    const isModule = target.file.endsWith(`.${EXT.file}`);
    const base = target.file.replace(/\.[^.]+$/, "");
    const extension = target.file.slice(base.length);

    return {
      label: `#${include}<${target.file}>;`,
      detail: target.detail,
      docs: target.docs,
      kind: vscode.CompletionItemKind.Module,
      snippet: isModule
        ? `#${esc(include)}<\${1:${esc(base)}}${esc(extension)}>;`
        : `#${esc(include)}<${esc(target.file)}>;`,
      filterText: `#${include}<${target.file}>;`,
    };
  });
};

/**
 * Used when the file has no `#include<language.lang>;` yet: one line per
 * language, written with that language's own `include` word.
 */
export const LANGUAGE_INCLUDES = (): KwDef[] =>
  listLanguages().flatMap((key) => {
    const grammar = Grammer(key);
    if (!grammar) return [];

    const line = `#${grammar.include.main}<${grammar.language}.${EXT.language}>;`;

    return [
      {
        label: line,
        detail: `language · ${grammar.language}`,
        docs: doc(grammar.about),
        kind: vscode.CompletionItemKind.Module,
        snippet: esc(line),
        filterText: line,
      },
    ];
  });
