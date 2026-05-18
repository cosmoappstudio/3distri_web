import { loadEnvConfig } from "@next/env";
import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const projectDir = path.normalize(process.cwd());

/** Önce Next'in varsayılan .env yükleme sırası */
loadEnvConfig(projectDir);

/** `.env*` sırası — düşükten yüksek önceleğe (son dosya kazanır). */
function orderedEnvFilenames(): string[] {
  const n = process.env.NODE_ENV ?? "development";
  if (n === "production") {
    return [".env", ".env.production", ".env.local", ".env.production.local"];
  }
  if (n === "test") {
    return [".env", ".env.test", ".env.local", ".env.test.local"];
  }
  return [
    ".env",
    ".env.development",
    ".env.local",
    ".env.development.local",
  ];
}

function parseEnvContents(contents: string): Record<string, string> {
  const out: Record<string, string> = {};
  const text = contents.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  for (const raw of text.split("\n")) {
    let line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("export ")) {
      line = line.slice("export ".length).trim();
    }
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim().replace(/^\uFEFF/, "");
    if (!key) continue;
    let val = line.slice(eq + 1).trim();
    const q = val[0];
    if (
      (q === '"' && val.endsWith('"')) ||
      (q === "'" && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val.replace(/^\uFEFF/, "");
  }
  return out;
}

/**
 * Shell'de `NEXT_PUBLIC_*=` gibi BOŞ tanımlı anahtarlar varken Next, `.env.local`
 * içindeki değeri yazmaz. Birleştirilmiş dosya içeriğini doğrudan process.env'e
 * yazarak bunu düzeltir (yalnızca boş olmayan değerler).
 */
function hydrateProcessEnvFromDotenvFiles(cwd: string): void {
  let merged: Record<string, string> = {};
  for (const name of orderedEnvFilenames()) {
    const fp = path.join(cwd, name);
    try {
      if (!fs.existsSync(fp)) continue;
      merged = {
        ...merged,
        ...parseEnvContents(fs.readFileSync(fp, "utf8")),
      };
    } catch {
      /* ignore */
    }
  }
  for (const [key, val] of Object.entries(merged)) {
    const trimmed = val.trim();
    if (trimmed === "") continue;
    process.env[key] = trimmed;
  }
}

hydrateProcessEnvFromDotenvFiles(projectDir);

/** Turbopack/Webpack istemci paketinin NEXT_PUBLIC_* gömesini garanti etmek için */
const NEXT_PUBLIC_SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
  process.env.SUPABASE_URL?.trim() ||
  "";
const NEXT_PUBLIC_SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  process.env.SUPABASE_ANON_KEY?.trim() ||
  "";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
