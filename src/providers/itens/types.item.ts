import * as vscode from "vscode";
import { KwDef } from "../../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces/index";
import { doc, esc } from "../utils/markdown";

export const TYPES = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];

  const T = Grammar.types;
  const Id = Grammar.example;
  const V = Grammar.specialValues;
  const typeOf = Grammar.library.__standard.__typeof.main;

  return [
    {
      label: T.__number.main,
      detail: `${typeOf} ${T.__number.main}`,
      docs: doc(
        T.__number.__description,
        `${T.__number.main} ${Id.__number[0]} = 17;\n${T.__number.main} ${Id.__number[2]} = 18.7;`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: T.__string.main,
      detail: `${typeOf} ${T.__string.main}`,
      docs: doc(
        T.__string.__description,
        `${T.__string.main} ${Id.__string[0]} = "Picasso";`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: T.__boolean.main,
      detail: `${typeOf} ${T.__boolean.main}`,
      docs: doc(
        `${T.__boolean.__description} (${V.__true.main} | ${V.__false.main})`,
        `${T.__boolean.main} ${Id.__boolean[0]} = ${V.__true.main};`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
    {
      label: T.__object.main,
      detail: `${typeOf} ${T.__object.main}`,
      docs: doc(
        T.__object.__description,
        `${T.__object.main} ${Id.__object[0]} = {\n    ${T.__string.main} ${Id.__string[0]} = "Picasso";\n}`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: `${esc(T.__object.main)} \${1:${esc(Id.__object[0])}} = {\n\t$0\n}`,
    },
    {
      label: T.__array.main,
      detail: `${T.__string.main} ${Id.__array[0]} = [ ... ]`,
      docs: doc(
        T.__array.__description,
        `${T.__string.main} ${Id.__array[0]} = ["a", "b", "c"];\n${Id.__array[0]}[0]:${T.__string.main} = "x";`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
      snippet: `\${1|${[T.__string.main, T.__number.main, T.__boolean.main].map(esc).join(",")}|} \${2:${esc(Id.__array[0])}} = [\${3}];`,
    },
    {
      label: `${T.__object.main}[]`,
      detail: `${T.__object.main} ${Id.__object[0]} = [ { ... }, { ... } ]`,
      docs: doc(
        T.__object.__description,
        `${T.__object.main} ${Id.__object[0]} = [\n    { ${T.__string.main} ${Id.__string[0]} = "Picasso"; ${T.__number.main} ${Id.__number[0]} = 91; },\n    { ${T.__string.main} ${Id.__string[0]} = "Dali"; ${T.__number.main} ${Id.__number[0]} = 84; }\n];`,
        "Array of objects: every element needs the same properties as the first one.",
      ),
      kind: vscode.CompletionItemKind.Snippet,
      filterText: T.__object.main,
      snippet: `${esc(T.__object.main)} \${1:${esc(Id.__object[0])}} = [\n\t{\n\t\t${esc(T.__string.main)} ${esc(Id.__string[0])} = \${2:"value"};\n\t\t${esc(T.__number.main)} ${esc(Id.__number[0])} = \${3:0};\n\t},\n\t{\n\t\t${esc(T.__string.main)} ${esc(Id.__string[0])} = \${4:"value"};\n\t\t${esc(T.__number.main)} ${esc(Id.__number[0])} = \${5:0};\n\t}\n];`,
    },
    {
      label: T.__void.main,
      detail: `${T.__void.main} ${Id.__function[0]}(...)`,
      docs: doc(
        T.__void.__description,
        `${T.__void.main} ${Id.__function[0]}() { ... }`,
      ),
      kind: vscode.CompletionItemKind.Keyword,
    },
  ];
};
