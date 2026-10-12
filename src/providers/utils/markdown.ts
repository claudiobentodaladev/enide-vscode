/** "to get the milliseconds" -> "To get the milliseconds." */
export function describe(text: string): string {
  const clean = (text ?? "").trim();
  if (!clean) return "";

  const first = clean[0].toUpperCase() + clean.slice(1);
  return /[.!?]$/.test(first) ? first : `${first}.`;
}

/** Markdown for the documentation panel: description + optional ENIDE example. */
export function doc(description: string, example?: string, note?: string): string {
  const parts = [describe(description)];

  if (example) parts.push("```nd\n" + example + "\n```");
  if (note) parts.push(note);

  return parts.join("\n\n");
}

/** Escapes text that is inserted literally inside a VS Code snippet. */
export function esc(text: string): string {
  return text.replace(/[\\$}]/g, "\\$&");
}
