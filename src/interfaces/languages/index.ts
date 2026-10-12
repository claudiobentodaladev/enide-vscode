export * from "./accessModifiers.interface";
export * from "./command.interface";
export * from "./error.interface";
export * from "./examples.interface";
export * from "./libraries";
export * from "./methods.interface";
export * from "./library.interface";
export * from "./specialValues.grammar";
export * from "./types.interface";
export * from "./words.interface";

import type { CommandsGrammar } from "./command.interface";
import type { LibraryGrammar } from "./library.interface";
import type { TypesGrammar } from "./types.interface";
import type { accessModifiers } from "./accessModifiers.interface";
import type { specialValues } from "./specialValues.grammar";
import type { MethodsGrammar } from "./methods.interface";
import type { words } from "./words.interface";
import type { ErrorMessage } from "./error.interface";
import type { ExamplesIdentifier } from "./examples.interface";

export interface LanguageGrammar {
  language: string;
  about: string;
  include: DocStructure;
  commands: CommandsGrammar;
  library: LibraryGrammar;
  types: TypesGrammar;
  accessModifiers: accessModifiers;
  specialValues: specialValues;
  methods: MethodsGrammar;
  words: words;
  errors: ErrorMessage;
  example: ExamplesIdentifier;
}

export interface DocStructure {
  main: string;
  __description: string;
}
