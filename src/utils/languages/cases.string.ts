export function Normalize(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function noSpace(value: string, removeSpaces = false): string {
  if (!removeSpaces) return value;
  return value.trim().replace(/\s+/g, "");
}

export function low(value: string, removeSpaces = false): string {
  return noSpace(Normalize(value).toLowerCase(), removeSpaces);
}

export function up(value: string, removeSpaces = false): string {
  return noSpace(Normalize(value).toUpperCase(), removeSpaces);
}

export function norm(value: string, removeSpaces = false): string {
  return noSpace(Normalize(value.toLowerCase()), removeSpaces);
}

export function normUp(value: string, removeSpaces = false): string {
  return noSpace(Normalize(value.toUpperCase()), removeSpaces);
}

export function normCap(value: string, removeSpaces = false): string {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return "";
  return noSpace(
    Normalize(trimmed[0].toUpperCase() + trimmed.slice(1).toLowerCase()),
    removeSpaces,
  );
}

export const capitalize = normCap;
