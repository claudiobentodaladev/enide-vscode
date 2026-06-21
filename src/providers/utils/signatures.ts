import * as vscode from "vscode";
import { LanguageGrammar } from "../enide-grammar/languages/grammar.interface";

interface SigDef {
  label: string;
  params: Array<{ label: string; doc: string }>;
  doc: string;
}

const SIGNATURES = (Grammar: LanguageGrammar | undefined): SigDef[] => {
  if (!Grammar) return [];

  const T = Grammar.types;
  const M = Grammar.methods.method;
  const Lib = Grammar.library;

  return [
    {
      label: `${M.__print.main}(...valores)`,
      doc: M.__print.__description,
      params: [
        {
          label: "...valores",
          doc: "Valores a imprimir, separados por vírgula.",
        },
      ],
    },

    {
      label: `${M.__scan.main}(${T.__number.main}, variável)`,
      doc: M.__scan.__description,
      params: [
        {
          label: T.__number.main,
          doc: `${T.__number.__description}.`,
        },
        {
          label: "variável",
          doc: "Variável onde guardar o valor lido.",
        },
      ],
    },

    {
      label: `${M.__return.main}(valor)`,
      doc: M.__return.__description,
      params: [
        {
          label: "valor",
          doc: "Expressão a retornar.",
        },
      ],
    },

    {
      label: `${Lib.__math.__sqrt.main}(${T.__number.main})`,
      doc: Lib.__math.__sqrt.__description,
      params: [
        {
          label: T.__number.main,
          doc: T.__number.__description,
        },
      ],
    },

    {
      label: `${Lib.__math.__pow.main}(base, expoente)`,
      doc: Lib.__math.__pow.__description,
      params: [
        { label: "base", doc: "Valor base." },
        { label: "expoente", doc: "Valor do expoente." },
      ],
    },

    {
      label: `${Lib.__math.__round.main}(${T.__number.main})`,
      doc: Lib.__math.__round.__description,
      params: [
        {
          label: T.__number.main,
          doc: T.__number.__description,
        },
      ],
    },

    {
      label: `${Lib.__math.__max.main}(a, b)`,
      doc: Lib.__math.__max.__description,
      params: [
        { label: "a", doc: "Primeiro número." },
        { label: "b", doc: "Segundo número." },
      ],
    },

    {
      label: `${Lib.__math.__min.main}(a, b)`,
      doc: Lib.__math.__min.__description,
      params: [
        { label: "a", doc: "Primeiro número." },
        { label: "b", doc: "Segundo número." },
      ],
    },

    {
      label: `${Lib.__string.__length.main}(str)`,
      doc: Lib.__string.__length.__description,
      params: [
        {
          label: "str",
          doc: T.__string.__description,
        },
      ],
    },

    {
      label: `${Lib.__string.__toUpperCase.main}(str)`,
      doc: Lib.__string.__toUpperCase.__description,
      params: [
        {
          label: "str",
          doc: T.__string.__description,
        },
      ],
    },

    {
      label: `${Lib.__string.__toLowerCase.main}(str)`,
      doc: Lib.__string.__toLowerCase.__description,
      params: [
        {
          label: "str",
          doc: T.__string.__description,
        },
      ],
    },

    {
      label: `${Lib.__string.__include.main}(str, sub)`,
      doc: Lib.__string.__include.__description,
      params: [
        { label: "str", doc: T.__string.__description },
        { label: "sub", doc: "Texto a procurar." },
      ],
    },

    {
      label: `${Lib.__string.__repeat.main}(str, n)`,
      doc: Lib.__string.__repeat.__description,
      params: [
        { label: "str", doc: T.__string.__description },
        { label: "n", doc: T.__number.__description },
      ],
    },
  ];
};

export const SIG_INDEX = (Grammar: LanguageGrammar | undefined) => {
  if (!Grammar) return;

  return new Map<string, vscode.SignatureInformation>(
    SIGNATURES(Grammar).map((s) => {
      const si = new vscode.SignatureInformation(
        s.label,
        new vscode.MarkdownString(s.doc),
      );
      si.parameters = s.params.map(
        (p) =>
          new vscode.ParameterInformation(
            p.label,
            new vscode.MarkdownString(p.doc),
          ),
      );
      return [s.label.split("(")[0], si];
    }),
  );
};
