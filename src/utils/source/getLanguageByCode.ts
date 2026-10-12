import config from "../../core/config";
import { includeRegEx } from "../../lexer/patterns/include.pattern";
import { Delimit } from "../parser";
import { Grammer, resolveLanguageKey } from "../../core/languages";

/**
 * Pure (no file system) version of the CLI `getLanguageByfilepath`:
 * returns the language key declared with `#include<language.lang>;`,
 * or "" when the file does not declare one.
 */
export function getLanguageByCode(code: string): string {
  for (const token of Delimit(code)) {
    const instruction = token.match(includeRegEx);
    const resolvedKey = resolveLanguageKey(
      instruction?.groups?.parameter ?? "",
    );

    if (
      instruction?.groups &&
      instruction.groups.extension === config.includes.extension.language &&
      resolvedKey &&
      instruction.groups.method.toLocaleLowerCase() ===
        Grammer(resolvedKey)?.include.main
    ) {
      return resolvedKey;
    }
  }

  return "";
}
