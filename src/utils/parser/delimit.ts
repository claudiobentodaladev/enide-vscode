export function Delimit(
  sourceCode: string,
  onUnclosedComment?: (comment: string) => void,
) {
  const result: string[] = [];
  let current = "";
  let deeping = 0;
  let inBlockComment = false;
  let inString = false;
  let commentStart = 0;
  const chars = [...sourceCode];

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const next = chars[i + 1];

    if (inString) {
      current += char;

      if (char === "\\") {
        current += next ?? "";
        i++;
      } else if (char === '"') {
        inString = false;
      }

      continue;
    }

    if (!inBlockComment && char === "/" && next === "*") {
      commentStart = i;
      i++;
      inBlockComment = true;
      continue;
    }

    if (inBlockComment && char === "*" && next === "/") {
      i++;
      inBlockComment = false;
      continue;
    }

    if (inBlockComment) continue;

    if (char === '"') {
      inString = true;
      current += char;
    } else if (char === "{") {
      deeping++;
      current += char;
    } else if (char === "}") {
      deeping--;
      current += char;
      if (deeping === 0) {
        result.push(current.replace(/\n+/g, "  ").trim());
        current = "";
      }
    } else if (char === ";" && deeping === 0) {
      current += char;
      result.push(current.replace(/\n+/g, "  ").trim());
      current = "";
    } else {
      current += char;
    }
  }

  if (current.trim()) {
    result.push(current.replace(/\n+/g, "  ").trim());
  }

  if (inBlockComment) {
    onUnclosedComment?.(
      chars.slice(commentStart).join("").replace(/\n+/g, "  ").trim(),
    );
  }

  return result.filter(Boolean);
}
