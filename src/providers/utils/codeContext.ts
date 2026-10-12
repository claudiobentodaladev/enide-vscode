/**
 * Lightweight, string/comment aware scanner used by the editor providers.
 *
 * ENIDE rules (same as the CLI `Delimit`):
 *  - strings use double quotes and may contain escaped characters (\")
 *  - block comments are written between slash-star and star-slash
 */

export type CodeState = "code" | "string" | "comment";

export interface CodeContext {
  state: CodeState;
  /** Offset (in `text`) of the opening quote when `state` is "string". */
  stringStart: number;
}

/** What the scanner knows about the text before the cursor. */
export function scanCode(text: string): CodeContext {
  let state: CodeState = "code";
  let stringStart = -1;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (state === "string") {
      if (char === "\\") {
        i++;
      } else if (char === '"') {
        state = "code";
      } else if (char === "\n") {
        // strings never span lines: recover instead of swallowing the file
        state = "code";
      }
      continue;
    }

    if (state === "comment") {
      if (char === "*" && next === "/") {
        i++;
        state = "code";
      }
      continue;
    }

    if (char === "/" && next === "*") {
      i++;
      state = "comment";
    } else if (char === '"') {
      state = "string";
      stringStart = i;
    }
  }

  return { state, stringStart: state === "string" ? stringStart : -1 };
}

export function isInsideStringOrComment(textBeforeCursor: string): boolean {
  return scanCode(textBeforeCursor).state !== "code";
}

/**
 * Replaces string literals and block comments with blanks (same length), so
 * regexes and bracket matching never look at their content.
 */
export function maskNonCode(text: string): string {
  let out = "";
  let state: CodeState = "code";

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (state === "string") {
      if (char === "\\" && next !== undefined) {
        out += "  ";
        i++;
      } else if (char === '"') {
        out += '"';
        state = "code";
      } else if (char === "\n") {
        out += "\n";
        state = "code";
      } else {
        out += " ";
      }
      continue;
    }

    if (state === "comment") {
      if (char === "*" && next === "/") {
        out += "  ";
        i++;
        state = "code";
      } else {
        out += char === "\n" ? "\n" : " ";
      }
      continue;
    }

    if (char === "/" && next === "*") {
      out += "  ";
      i++;
      state = "comment";
    } else if (char === '"') {
      out += '"';
      state = "string";
    } else {
      out += char;
    }
  }

  return out;
}

export interface CallContext {
  /** Name written right before the innermost unclosed "(" */
  name: string;
  /** Index of the argument the cursor is in (top-level commas only). */
  argument: number;
}

const IDENT_BEFORE_PAREN = /([\p{L}_][\p{L}\p{N}_]*)\s*$/u;

/**
 * Finds the innermost call whose "(" is still open at the end of `text`.
 * Parentheses and commas inside strings/comments are ignored, and commas of
 * nested calls are not counted for the outer call.
 */
export function findCallContext(text: string): CallContext | undefined {
  const masked = maskNonCode(text);
  const stack: { at: number; commas: number }[] = [];

  for (let i = 0; i < masked.length; i++) {
    const char = masked[i];

    if (char === "(") stack.push({ at: i, commas: 0 });
    else if (char === ")") stack.pop();
    else if (char === "," && stack.length) stack[stack.length - 1].commas++;
  }

  // skip groups that are not calls, e.g. `(1 + 2)` -> keep looking outwards
  while (stack.length) {
    const open = stack.pop()!;
    const name = masked.slice(0, open.at).match(IDENT_BEFORE_PAREN)?.[1];
    if (name) return { name, argument: open.commas };
  }

  return undefined;
}
