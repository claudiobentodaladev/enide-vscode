/**
 * Syntax checks that do not depend on VS Code, so they can be unit tested.
 * Mirrors the CLI (`splitStatementsSpans` / `checkMissingSemicolon`), plus
 * stray closers, which the CLI does not report.
 */

export type IssueKind =
  | "unclosedBlock"
  | "unclosedBracket"
  | "unclosedComment"
  | "unclosedString"
  | "strayBrace"
  | "strayBracket"
  | "missingSemicolon";

export interface Issue {
  kind: IssueKind;
  /** offset of the first character to underline */
  start: number;
  /** offset after the last character to underline */
  end: number;
  /** 1-based line of `start` */
  line: number;
}

interface Statement {
  text: string;
  start: number;
}

export function lineAt(source: string, offset: number): number {
  let line = 1;
  for (let i = 0; i < offset && i < source.length; i++) {
    if (source[i] === "\n") line++;
  }
  return line;
}

/** Same string literal the CLI uses: `"` ... `"` with `\` escapes, may span lines. */
function maskStrings(text: string): string {
  return text.replace(/"(?:[^"\\]|\\.)*"/g, (m) => `"${"_".repeat(m.length - 2)}"`);
}

export function analyze(source: string, typeWords: string[] = []): Issue[] {
  const issues: Issue[] = [];
  const chars = source.split("");
  const statements: Statement[] = [];
  const braces: number[] = [];
  const brackets: number[] = [];

  let depth = 0;
  let square = 0;
  let inComment = false;
  let inString = false;
  let commentStart = 0;
  let stringStart = 0;
  let segmentStart = 0;

  const push = (kind: IssueKind, start: number, end: number) =>
    issues.push({ kind, start, end, line: lineAt(source, start) });

  const blank = (from: number, to: number) => {
    for (let k = from; k < to; k++) if (chars[k] !== "\n") chars[k] = " ";
  };

  const emit = (from: number, to: number) => {
    const raw = chars.slice(from, to).join("");
    const text = raw.trim();
    if (!text) return;
    statements.push({ text, start: from + (raw.length - raw.trimStart().length) });
  };

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const next = chars[i + 1];

    if (inString) {
      if (char === "\\") i++;
      else if (char === '"') inString = false;
      continue;
    }

    if (!inComment && char === "/" && next === "*") {
      commentStart = i;
      inComment = true;
      i++;
      continue;
    }

    if (inComment) {
      if (char === "*" && next === "/") {
        i++;
        inComment = false;
        blank(commentStart, i + 1);
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      stringStart = i;
    } else if (char === "{") {
      depth++;
      braces.push(i);
    } else if (char === "}") {
      if (depth === 0) {
        push("strayBrace", i, i + 1);
        segmentStart = i + 1;
        continue;
      }
      depth--;
      braces.pop();

      if (depth === 0 && square === 0) {
        emit(segmentStart, i + 1);

        let ahead = i + 1;
        while (ahead < chars.length && /\s/.test(chars[ahead])) ahead++;
        if (chars[ahead] === ";") i = ahead;

        segmentStart = i + 1;
      }
    } else if (char === "[") {
      square++;
      brackets.push(i);
    } else if (char === "]") {
      if (square === 0) {
        push("strayBracket", i, i + 1);
        continue;
      }
      square--;
      brackets.pop();
    } else if (char === ";" && depth === 0 && square === 0) {
      emit(segmentStart, i + 1);
      segmentStart = i + 1;
    }
  }

  if (inComment) {
    blank(commentStart, chars.length);
    push("unclosedComment", commentStart, Math.min(commentStart + 2, source.length));
  }

  emit(segmentStart, chars.length);

  if (inString) {
    push("unclosedString", stringStart, stringStart + 1);
  } else if (!inComment) {
    const lastBrace = braces[braces.length - 1];
    const lastBracket = brackets[brackets.length - 1];

    if (lastBrace !== undefined || lastBracket !== undefined) {
      const useBrace =
        lastBracket === undefined ||
        (lastBrace !== undefined && lastBrace > lastBracket);
      const open = useBrace ? lastBrace : lastBracket;
      push(useBrace ? "unclosedBlock" : "unclosedBracket", open, open + 1);
    }
  }

  if (typeWords.length > 0) {
    for (const statement of statements) {
      for (const at of missingSemicolons(statement.text, typeWords)) {
        const start = statement.start + at.index;
        push("missingSemicolon", start, start + at.length);
      }
    }
  }

  return issues.sort((a, b) => a.start - b.start);
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** `number a = 1 number b = 2;` -> position of the second `number`. */
function missingSemicolons(
  statement: string,
  typeWords: string[],
): { index: number; length: number }[] {
  const types = typeWords.map(escapeRegExp).join("|");
  const masked = maskStrings(statement.replace(/[\r\n]/g, " "));

  const head = new RegExp(
    `^\\s*(?:${types})\\s+[\\p{L}_][\\p{L}\\p{N}_]*\\s*=`,
    "u",
  ).exec(masked);
  if (!head) return [];

  const next = new RegExp(
    `\\s(${types})\\s+[\\p{L}_][\\p{L}\\p{N}_]*\\s*(=|\\[)`,
    "uy",
  );
  const found: { index: number; length: number }[] = [];
  let level = 0;

  for (let i = head[0].length; i < masked.length; i++) {
    const char = masked[i];

    if ("{[(".includes(char)) level++;
    else if ("}])".includes(char)) level--;
    else if (level === 0 && /\s/.test(char)) {
      next.lastIndex = i;
      const m = next.exec(masked);
      if (m) found.push({ index: i + 1, length: m[1].length });
    }
  }

  return found;
}
