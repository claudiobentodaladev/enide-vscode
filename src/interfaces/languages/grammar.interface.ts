import type { ErrorMessage } from "./error.interface";

export type DocEntry = {
  main: string;
  __description: string;
};

export type GrammarEntry = DocEntry & {
  [key: string]: unknown;
};

export type ExampleList = [string, ...string[]] | string[];

export type LibraryEntry = {
  main: DocEntry;
  [key: string]: unknown;
};

export type LibrarySection = Record<string, DocEntry>;

export type GrammarMap = Record<string, DocEntry>;

export interface LanguageGrammar {
  language: string;
  about: string;
  include: { main: string; __description: string };
  commands: Record<string, DocEntry>;
  library: {
    __standard: Record<string, DocEntry>;
    __math: Record<string, DocEntry>;
    __string: Record<string, DocEntry>;
    __date: Record<string, DocEntry>;
    __array: Record<string, DocEntry>;
    __time: Record<string, DocEntry>;
  };
  types: Record<string, DocEntry>;
  words: Record<string, DocEntry>;
  specialValues: Record<string, DocEntry>;
  accessModifiers: Record<string, DocEntry>;
  methods: {
    method: Record<string, DocEntry>;
    sentences: Record<string, DocEntry>;
  };
  errors: ErrorMessage;
  example: Record<string, ExampleList>;
}
