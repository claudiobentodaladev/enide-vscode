export function formatEnide(source: string, tabSize: number = 4): string {
  const tab = " ".repeat(tabSize);
  const rawLines = source.split(/\r?\n/);
  const formatted: string[] = [];
  let depth = 0;
  let prevWasBlank = false;
  let prevWasTopLevel = false;

  for (const raw of rawLines) {
    const trimmed = raw.trim();

    if (trimmed === "") {
      if (!prevWasBlank) {
        formatted.push("");
        prevWasBlank = true;
      }
      continue;
    }
    prevWasBlank = false;

    if (trimmed.startsWith("}")) depth = Math.max(0, depth - 1);

    const line = formatLine(trimmed);

    const isTopLevel = depth === 0 && isTopLevelDeclaration(line);
    if (
      isTopLevel &&
      prevWasTopLevel &&
      formatted.length > 0 &&
      formatted[formatted.length - 1] !== ""
    )
      formatted.push("");

    formatted.push(tab.repeat(depth) + line);
    prevWasTopLevel = isTopLevel;

    if (line.endsWith("{")) depth++;
  }

  while (formatted.length > 0 && formatted[formatted.length - 1] === "")
    formatted.pop();
  return formatted.join("\n") + "\n";
}

function formatLine(raw: string): string {
  let line = normalizeInclude(raw);

  const { clean, restore } = extractLiterals(line);
  line = clean;

  line = normalizeOperators(line);
  line = normalizeCommas(line);
  line = normalizeBlockBrace(line);
  line = normalizeElseCatch(line);
  line = line.replace(/ {2,}/g, " ").trim();
  line = ensureSemicolon(line);

  return restore(line).trim();
}

function extractLiterals(line: string) {
  const ph: string[] = [];

  let r = line.replace(/#\w+<[^>]*>/gi, (m) => {
    const k = `\x00${ph.length}\x00`;
    ph.push(m);
    return k;
  });

  r = r.replace(/\/\*[\s\S]*?\*\//g, (m) => {
    const k = `\x00${ph.length}\x00`;
    ph.push(m);
    return k;
  });

  r = r.replace(/"(?:[^"\\]|\\.)*"/g, (m) => {
    const k = `\x00${ph.length}\x00`;
    ph.push(m);
    return k;
  });

  return {
    clean: r,
    restore: (s: string) => s.replace(/\x00(\d+)\x00/g, (_, i) => ph[+i]),
  };
}

function normalizeInclude(line: string): string {
  return line.replace(
    /#(\w+)\s*<([^>]+?)>/gi,
    (_, keyword, path) => `#${keyword}<${path.trim()}>`,
  );
}

function normalizeOperators(line: string): string {
  line = line.replace(/\s*\*\*=\s*/g, " **= ");
  line = line.replace(/\s*\+=\s*/g, " += ");
  line = line.replace(/\s*-=\s*/g, " -= ");
  line = line.replace(/\s*\*=\s*/g, " *= ");
  line = line.replace(/\s*\/=\s*/g, " /= ");
  line = line.replace(/\s*%=\s*/g, " %= ");

  line = line.replace(/\s*===\s*/g, " === ");
  line = line.replace(/\s*!==\s*/g, " !== ");
  line = line.replace(/\s*==\s*/g, " == ");
  line = line.replace(/\s*!=\s*/g, " != ");

  line = line.replace(/\s*>=\s*/g, " >= ");
  line = line.replace(/\s*<=\s*/g, " <= ");

  line = line.replace(/\s*\*\*\s*/g, " ** ");

  line = line.replace(/(\w)\s*\+\+/g, "$1++");
  line = line.replace(/--\s*(\w)/g, "--$1");

  line = line.replace(/\s*&&\s*/g, " && ");
  line = line.replace(/\s*\|\|\s*/g, " || ");

  line = line.replace(/([\w\d)\]])\s*>\s*([\w\d(!"'])/g, "$1 > $2");
  line = line.replace(/([\w\d)\]])\s*<\s*([\w\d(!"'])/g, "$1 < $2");

  line = line.replace(/([\w\d\]"])\s*=(?!=)\s*/g, "$1 = ");

  line = line.replace(/([\w\d)\]])\s*\+(?!\+|=)\s*/g, "$1 + ");
  line = line.replace(/([\w\d)\]])\s*-(?!-|=)\s*/g, "$1 - ");
  line = line.replace(/([\w\d)\]])\s*\*(?!\*|=)\s*/g, "$1 * ");
  line = line.replace(/([\w\d)\]])\s*\/(?!=)\s*/g, "$1 / ");
  line = line.replace(/([\w\d)\]])\s*%(?!=)\s*/g, "$1 % ");

  return line;
}

function normalizeCommas(line: string): string {
  return line.replace(/,\s*/g, ", ");
}

function normalizeBlockBrace(line: string): string {
  line = line.replace(/\)\s*\{/g, ") {");
  line = line.replace(/(\w)\s*\{/g, "$1 {");
  return line;
}

function normalizeElseCatch(line: string): string {
  line = line.replace(/}\s*(\w+)\s*\{/g, "} $1 {");
  line = line.replace(/}\s*(\w+)\s+(\w+)\s*\(/g, "} $1 $2(");
  return line;
}

function ensureSemicolon(line: string): string {
  if (!line || line.endsWith(";") || line.endsWith("{") || line.endsWith("}"))
    return line;
  if (/^\/\*.*\*\/$/.test(line)) return line;
  return line + ";";
}

function isTopLevelDeclaration(line: string): boolean {
  return line.startsWith("#") || line.endsWith("{");
}
