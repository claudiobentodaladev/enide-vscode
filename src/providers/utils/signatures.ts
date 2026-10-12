import * as vscode from "vscode";
import { LanguageGrammar } from "../../interfaces";
import { Normalize } from "../../utils/languages/unicodeNormalize";
import { describe } from "./markdown";

interface SigDef {
  /** word typed by the user, e.g. `Sqrt` */
  name: string;
  params: Array<{ label: string; doc: string }>;
  doc: string;
}

const SIGNATURES = (Grammar: LanguageGrammar | undefined): SigDef[] => {
  if (!Grammar) return [];

  const T = Grammar.types;
  const M = Grammar.methods.method;
  const L = Grammar.library;

  const text = T.__string.__description;
  const number = T.__number.__description;

  return [
    // methods
    { name: M.__print.main, doc: M.__print.__description, params: [{ label: "...values", doc: "Values to show." }] },
    { name: M.__clear.main, doc: M.__clear.__description, params: [] },
    {
      name: M.__scan.main,
      doc: M.__scan.__description,
      params: [
        { label: "type", doc: `${T.__number.main} | ${T.__string.main} | ${T.__boolean.main}` },
        { label: "variable", doc: "Where the typed value is stored (a variable or `list[index]`)." },
      ],
    },
    { name: M.__return.main, doc: M.__return.__description, params: [{ label: "value", doc: "Value returned by the function." }] },

    // standard
    { name: L.__standard.__isarray.main, doc: L.__standard.__isarray.__description, params: [{ label: "value", doc: "Any value." }] },
    { name: L.__standard.__isobject.main, doc: L.__standard.__isobject.__description, params: [{ label: "value", doc: "Any value." }] },
    { name: L.__standard.__typeof.main, doc: L.__standard.__typeof.__description, params: [{ label: "value", doc: "Any value." }] },
    { name: L.__standard.__parse.main, doc: L.__standard.__parse.__description, params: [{ label: "text", doc: text }] },

    // math
    { name: L.__math.__sqrt.main, doc: L.__math.__sqrt.__description, params: [{ label: T.__number.main, doc: number }] },
    {
      name: L.__math.__pow.main,
      doc: L.__math.__pow.__description,
      params: [
        { label: "base", doc: "Base value." },
        { label: "exponent", doc: "Exponent value." },
      ],
    },
    { name: L.__math.__round.main, doc: L.__math.__round.__description, params: [{ label: T.__number.main, doc: number }] },
    { name: L.__math.__random.main, doc: L.__math.__random.__description, params: [] },
    {
      name: L.__math.__max.main,
      doc: L.__math.__max.__description,
      params: [{ label: "a", doc: "First number." }, { label: "b", doc: "Second number." }],
    },
    {
      name: L.__math.__min.main,
      doc: L.__math.__min.__description,
      params: [{ label: "a", doc: "First number." }, { label: "b", doc: "Second number." }],
    },
    { name: L.__math.__isNumber.main, doc: L.__math.__isNumber.__description, params: [{ label: "value", doc: "Any value." }] },
    { name: L.__math.__isInteger.main, doc: L.__math.__isInteger.__description, params: [{ label: "value", doc: "Any value." }] },
    { name: L.__math.__isFloat.main, doc: L.__math.__isFloat.__description, params: [{ label: "value", doc: "Any value." }] },
    { name: L.__math.__cos.main, doc: L.__math.__cos.__description, params: [{ label: "angle", doc: "Angle in radians." }] },
    { name: L.__math.__sin.main, doc: L.__math.__sin.__description, params: [{ label: "angle", doc: "Angle in radians." }] },
    { name: L.__math.__tan.main, doc: L.__math.__tan.__description, params: [{ label: "angle", doc: "Angle in radians." }] },

    // string
    { name: L.__string.__length.main, doc: L.__string.__length.__description, params: [{ label: "text", doc: text }] },
    { name: L.__string.__toUpperCase.main, doc: L.__string.__toUpperCase.__description, params: [{ label: "text", doc: text }] },
    { name: L.__string.__toLowerCase.main, doc: L.__string.__toLowerCase.__description, params: [{ label: "text", doc: text }] },
    {
      name: L.__string.__include.main,
      doc: L.__string.__include.__description,
      params: [{ label: "text", doc: text }, { label: "part", doc: "Text to look for." }],
    },
    {
      name: L.__string.__repeat.main,
      doc: L.__string.__repeat.__description,
      params: [{ label: "text", doc: text }, { label: "times", doc: number }],
    },

    // array
    { name: L.__array.__length.main, doc: L.__array.__length.__description, params: [{ label: "array", doc: "The array." }] },
    {
      name: L.__array.__join.main,
      doc: L.__array.__join.__description,
      params: [{ label: "array", doc: "The array." }, { label: "separator", doc: "Text placed between the elements." }],
    },
    {
      name: L.__array.__addStart.main,
      doc: L.__array.__addStart.__description,
      params: [{ label: "array", doc: "The array." }, { label: "value", doc: "Value inserted at the start." }],
    },
    {
      name: L.__array.__addEnd.main,
      doc: L.__array.__addEnd.__description,
      params: [{ label: "array", doc: "The array." }, { label: "value", doc: "Value appended at the end." }],
    },

    // time
    {
      name: L.__time.__timeOut.main,
      doc: L.__time.__timeOut.__description,
      params: [{ label: "callback", doc: "Function to run once." }, { label: "milliseconds", doc: "Delay in milliseconds." }],
    },
    {
      name: L.__time.__timeInterval.main,
      doc: L.__time.__timeInterval.__description,
      params: [{ label: "callback", doc: "Function to run repeatedly." }, { label: "milliseconds", doc: "Interval in milliseconds." }],
    },
  ];
};

export const SIG_INDEX = (Grammar: LanguageGrammar | undefined) => {
  if (!Grammar) return;

  return new Map<string, vscode.SignatureInformation>(
    SIGNATURES(Grammar).map((s) => {
      const label = `${s.name}(${s.params.map((p) => p.label).join(", ")})`;
      const info = new vscode.SignatureInformation(
        label,
        new vscode.MarkdownString(describe(s.doc)),
      );
      info.parameters = s.params.map(
        (p) =>
          new vscode.ParameterInformation(
            p.label,
            new vscode.MarkdownString(p.doc),
          ),
      );
      return [Normalize(s.name), info];
    }),
  );
};
