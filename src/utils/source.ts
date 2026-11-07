export function getLanguageByCode(source: string): string | null {
  const normalized = source.trim().toLowerCase();

  if (!normalized) return null;

  const candidates = [
    "afrikaans",
    "catala",
    "deutsch",
    "english",
    "espanol",
    "francais",
    "italiano",
    "kimbundu",
    "kriolu",
    "lingala",
    "portugues",
    "shona",
    "swahili",
    "yoruba",
    "zulu",
  ];

  for (const language of candidates) {
    if (normalized.includes(language)) return language;
  }

  return "english";
}

export default { getLanguageByCode };
