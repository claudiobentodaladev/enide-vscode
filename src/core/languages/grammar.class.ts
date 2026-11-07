import type { LanguageGrammar } from "./index";

import { norm, low } from "../../utils/languages/cases.string";
import {
  mapCommands,
  mapLibrary,
  mapMethods,
  mapErrors,
  mapExemples,
} from "./builders";
import {
  mapTypes,
  mapWords,
  mapSpecialValues,
  mapAccessModifiers,
} from "./builders";

export class Language {
  #grammar: LanguageGrammar;

  #cache: LanguageGrammar | null = null;

  constructor(grammar: LanguageGrammar) {
    this.#grammar = grammar;
  }

  /**
   * The grammar exactly as written (no accent/case folding). Used for text
   * that is shown as a sentence, such as diagnostic hints.
   */
  raw(): LanguageGrammar {
    return this.#grammar;
  }

  /** Editor only: forget the cached result (accent toggle changed). */
  reset(): void {
    this.#cache = null;
  }

  grammar(): LanguageGrammar {
    if (this.#cache) return this.#cache;

    const Grammar = this.#grammar;

    this.#cache = {
      language: norm(Grammar.language ?? "", true),
      about: norm(Grammar.about ?? "", false),

      include: {
        main: norm(Grammar.include?.main ?? "", true),
        __description: low(Grammar.include?.__description ?? "", false),
      },

      commands: mapCommands(Grammar.commands),
      library: mapLibrary(Grammar.library),
      types: mapTypes(Grammar.types),
      words: mapWords(Grammar.words),
      specialValues: mapSpecialValues(Grammar.specialValues),
      accessModifiers: mapAccessModifiers(Grammar.accessModifiers),
      methods: mapMethods(Grammar.methods),
      errors: mapErrors(Grammar.errors),
      example: mapExemples(Grammar.example),
    };

    return this.#cache!;
  }
}
