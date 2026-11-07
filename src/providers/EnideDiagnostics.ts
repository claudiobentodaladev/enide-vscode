import * as vscode from "vscode";

import { LanguageGrammar } from "../interfaces";
import { RawGrammar } from "../core/languages/grammar";
import { GrammarResolver } from "./grammarResolver";
import { analyze, Issue, IssueKind } from "../utils/syntax/analyze";

/** Same fallbacks as the CLI (`DEFAULT_ERROR_TEXTS`), used when a grammar has no text. */
const DEFAULT_HINTS = {
  hintMissingSemicolon: 'missing ";" before this statement',
  hintUnclosedBlock: 'the "{" opened on line {line} is never closed with "}"',
  hintUnclosedBracket: 'the "[" opened on line {line} is never closed with "]"',
  hintUnclosedComment:
    "the comment opened on line {line} is never closed with */",
  hintUnclosedString:
    "the text opened on line {line} is missing its closing quote",
} as const;

type HintKey = keyof typeof DEFAULT_HINTS;

const HINT_OF: Partial<Record<IssueKind, HintKey>> = {
  unclosedBlock: "hintUnclosedBlock",
  unclosedBracket: "hintUnclosedBracket",
  unclosedComment: "hintUnclosedComment",
  unclosedString: "hintUnclosedString",
  missingSemicolon: "hintMissingSemicolon",
};

const DEBOUNCE_MS = 300;

function typeWords(grammar: LanguageGrammar | undefined): string[] {
  if (!grammar) return [];
  const { __number, __string, __boolean, __object } = grammar.types;
  return [__number.main, __string.main, __boolean.main, __object.main].filter(
    Boolean,
  );
}

function hintText(
  raw: LanguageGrammar | null | undefined,
  key: HintKey,
  vars: Record<string, string | number>,
): string {
  const template = raw?.errors?.__labels?.[key]?.trim() || DEFAULT_HINTS[key];
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in vars ? String(vars[name]) : whole,
  );
}

function messageOf(
  issue: Issue,
  grammar: LanguageGrammar | undefined,
  raw: LanguageGrammar | null | undefined,
  source: string,
): string {
  const tag = grammar?.errors.__SyntaxError.tag ?? "SYNTAX_ERROR";
  const hintKey = HINT_OF[issue.kind];

  if (hintKey) {
    return `${tag}: ${hintText(raw, hintKey, { line: issue.line })}`;
  }

  // stray `}` or `]`
  const label = grammar?.errors.__labels.invalidToken || "Invalid Token";
  return `${tag}: ${label}: ${source.slice(issue.start, issue.end)}`;
}

export function toDiagnostics(
  document: vscode.TextDocument,
  grammar: LanguageGrammar | undefined,
): vscode.Diagnostic[] {
  const text = document.getText();
  const raw = grammar ? RawGrammar(grammar.language) : null;

  return analyze(text, typeWords(grammar)).map((issue) => {
    const range = new vscode.Range(
      document.positionAt(issue.start),
      document.positionAt(issue.end),
    );
    const diagnostic = new vscode.Diagnostic(
      range,
      messageOf(issue, grammar, raw, text),
      vscode.DiagnosticSeverity.Error,
    );
    diagnostic.source = "enide";
    diagnostic.code = issue.kind;
    return diagnostic;
  });
}

export interface DiagnosticsController {
  /** Re-checks every open ENIDE document (e.g. after the accent toggle). */
  refreshAll(): void;
}

export function registerDiagnostics(
  context: vscode.ExtensionContext,
  resolver: GrammarResolver,
  languageId: string,
): DiagnosticsController {
  const collection = vscode.languages.createDiagnosticCollection("enide");
  const timers = new Map<string, NodeJS.Timeout>();

  const isEnide = (doc: vscode.TextDocument) =>
    doc.languageId === languageId &&
    (doc.uri.scheme === "file" || doc.uri.scheme === "untitled");

  const check = (doc: vscode.TextDocument) => {
    if (!isEnide(doc)) return;
    collection.set(doc.uri, toDiagnostics(doc, resolver(doc)));
  };

  const schedule = (doc: vscode.TextDocument) => {
    if (!isEnide(doc)) return;

    const key = doc.uri.toString();
    const pending = timers.get(key);
    if (pending) clearTimeout(pending);

    timers.set(
      key,
      setTimeout(() => {
        timers.delete(key);
        check(doc);
      }, DEBOUNCE_MS),
    );
  };

  context.subscriptions.push(
    collection,
    { dispose: () => timers.forEach((timer) => clearTimeout(timer)) },
    vscode.workspace.onDidOpenTextDocument(check),
    vscode.workspace.onDidChangeTextDocument((event) =>
      schedule(event.document),
    ),
    vscode.workspace.onDidCloseTextDocument((doc) => {
      const key = doc.uri.toString();
      const pending = timers.get(key);
      if (pending) clearTimeout(pending);
      timers.delete(key);
      collection.delete(doc.uri);
    }),
  );

  vscode.workspace.textDocuments.forEach(check);

  return {
    refreshAll: () => vscode.workspace.textDocuments.forEach(check),
  };
}
