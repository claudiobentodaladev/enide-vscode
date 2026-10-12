import * as vscode from "vscode";
import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces";
import { capitalize } from "../../utils/languages/cases.string";

export const SENTENCES = (Grammar: LanguageGrammar | undefined): KwDef[] => {
  if (!Grammar) return [];
  const Sentences = Grammar.methods.sentences;
  const Builtins = Grammar.methods.method;
  const Modifiers = Grammar.accessModifiers;
  const Identifier = Grammar.example;

  const Types = Grammar.types;

  return [
    {
      label: Sentences.__function.main,
      detail: Sentences.__function.main.concat(
        ` ${Identifier.__string[0]}(params) { }`,
      ),
      docs: Sentences.__function.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__function.main} ${Identifier.__function[0]}(${Types.__number.main} a, ${Types.__number.main} b) {\n    ${Builtins.__return.main}(a + b);\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__function.main.concat(
        " ${1:",
        Identifier.__string[0],
        "}(${2:params}) {\n\t${3}\n}",
      ),
    },
    {
      label: Sentences.__if.main,
      detail: Sentences.__if.main.concat("(condition) { }"),
      docs: Sentences.__if.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__if.main}(${Identifier.__number[0]} >= 18) {\n    \n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__if.main.concat("(${1:condition}) {\n\t${2}\n}"),
    },
    {
      label: Sentences.__else.main,
      detail: Sentences.__else.main.concat(
        " { } / ",
        Sentences.__else.main,
        " ",
        Sentences.__if.main,
        "(condition) { }",
      ),
      docs: Sentences.__else.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__if.main}(x > 0) {\n    ${Builtins.__print.main}("positive");\n} ${Sentences.__else.main} ${Sentences.__if.main}(x < 0) {\n    ${Builtins.__print.main}("negative");\n} ${Sentences.__else.main} {\n    ${Builtins.__print.main}("zero");\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__else.main.concat(" {\n\t${1}\n}"),
    },
    {
      label: Sentences.__while.main,
      detail: Sentences.__while.main.concat("(condition) { }"),
      docs: Sentences.__while.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__while.main}(${Identifier.__number[0]} < 5) {\n    ${Builtins.__print.main}(${Identifier.__number[0]});\n    ${Identifier.__number[0]}:${Types.__number.main} += 1;\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__while.main.concat("(${1:condition}) {\n\t${2}\n}"),
    },
    {
      label: Sentences.__for.main,
      detail: Sentences.__for.main.concat("(init, condition, increment) { }"),
      docs: Sentences.__for.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__for.main}(${Types.__number.main} i = 0, i < 5, i++) {\n    ${Builtins.__print.main}(i);\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__for.main.concat(
        "(",
        Types.__number.main,
        " ${1:i} = ${2:0}, ${1:i} < ${3:10}, ${1:i}++) {\n\t${4}\n}",
      ),
    },
    {
      label: Sentences.__switch.main,
      detail: Sentences.__switch.main.concat(
        "(expr) { ",
        `${Sentences.__case.main} / ${Sentences.__default.main}`,
        " }",
      ),
      docs: Sentences.__switch.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__switch.main}(${Identifier.__number[0]}) {\n    ${Sentences.__case.main}(1) { ${Builtins.__print.main}("one"); }\n    ${Sentences.__case.main}(2) { ${Builtins.__print.main}("two"); }\n    ${Sentences.__default.main} { ${Builtins.__print.main}("other"); }\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__switch.main.concat(
        "(${1:expression}) {\n\t",
        Sentences.__case.main,
        "(${2:value}) { ${3} }\n\t",
        Sentences.__default.main,
        " { ${4} }\n}",
      ),
    },
    {
      label: Sentences.__case.main,
      detail: Sentences.__case.main.concat("(value) { }"),
      docs: Sentences.__case.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__case.main}(1) { ${Builtins.__print.main}("one"); }\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__case.main.concat("(${1:value}) { ${2} }"),
    },
    {
      label: Sentences.__default.main,
      detail: Sentences.__default.main.concat(" { }"),
      docs: Sentences.__default.__description.concat("."),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__default.main.concat(" { ${1} }"),
    },
    {
      label: Sentences.__try.main,
      detail: Sentences.__try.main.concat(
        " { } ",
        `${Sentences.__catch.main} { } ${Sentences.__finally.main}`,
        " { }",
      ),
      docs: Sentences.__try.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__try.main} {\n    ${Builtins.__print.main}("trying...");\n} ${Sentences.__catch.main} {\n    \n} ${Sentences.__finally.main} {\n   \n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__try.main.concat(
        " {\n\t${1}\n} ",
        Sentences.__catch.main,
        " {\n\t${2}\n} ",
        Sentences.__finally.main,
        " {\n\t${3}\n}",
      ),
    },
    {
      label: Sentences.__catch.main,
      detail: Sentences.__catch.main.concat(" { }"),
      docs: Sentences.__catch.__description.concat("."),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__catch.main.concat(" {\n\t${1}\n}"),
    },
    {
      label: Sentences.__finally.main,
      detail: Sentences.__finally.main.concat(" { }"),
      docs: Sentences.__finally.__description.concat("."),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__finally.main.concat(" {\n\t${1}\n}"),
    },
    {
      label: Sentences.__class.main,
      detail: `${Sentences.__class.main} ${capitalize(Identifier.__string[0])} { ${Sentences.__constructor.main} { } ${Sentences.__function.main} … }`,
      docs: Sentences.__class.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__class.main} ${capitalize(Identifier.__object[0])} {\n    ${Sentences.__constructor.main} {\n        ${Modifiers.__public.main} ${Types.__string.main} ${Identifier.__string[0]};\n        ${Modifiers.__private.main} ${Types.__number.main} ${Identifier.__number[0]};\n    }\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__class.main.concat(
        " ${1:" + capitalize(Identifier.__object[0]) + "} {\n\t",
        Sentences.__constructor.main,
        " {\n\t\t${2:",
        Modifiers.__public.main,
        " ",
        Types.__string.main,
        " " + Identifier.__string[0] + ";}\n\t}\n\n\t${3}\n}",
      ),
    },
    {
      label: Sentences.__constructor.main,
      detail: Sentences.__constructor.main.concat(" { }"),
      docs: Sentences.__constructor.__description
        .concat(
          ".\n\n```nd\n",
          `${Sentences.__constructor.main} {\n    ${Modifiers.__public.main} ${Types.__string.main} ${Identifier.__string[0]};\n    ${Modifiers.__private.main} ${Types.__number.main} ${Identifier.__number[0]};\n}\n`,
        )
        .concat("```"),
      kind: vscode.CompletionItemKind.Snippet,
      snippet: Sentences.__constructor.main.concat(
        " {\n\t${1:",
        Modifiers.__public.main,
        " ",
        Types.__string.main,
        " " + Identifier.__string[0] + ";}\n}",
      ),
    },
  ];
};
