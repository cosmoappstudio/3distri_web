/** Yalnızca `process.env` — fs yok (ortak yardımcılar). */

export function normalizeEnv(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const t = value.replace(/^\uFEFF/, "").trim();
  return t.length ? t : undefined;
}

export function pickPublicFromProcess(...keys: string[]): string | undefined {
  for (const key of keys) {
    const fromProc = normalizeEnv(process.env[key]);
    if (fromProc) return fromProc;
  }
  return undefined;
}
