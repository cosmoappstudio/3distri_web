import { createServiceClient } from "@/lib/supabase/service";
import { NextResponse } from "next/server";

const UPLOAD_BUCKET = "stl-files";

const ALLOWED: Record<string, string> = {
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const MAX_BYTES = 10 * 1024 * 1024;

function detectExt(filename: string): keyof typeof ALLOWED | null {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".pdf")) return ".pdf";
  if (lower.endsWith(".png")) return ".png";
  if (lower.endsWith(".svg")) return ".svg";
  return null;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 });
    }

    const ext = detectExt(file.name);
    const contentType = ext ? ALLOWED[ext] : undefined;
    if (!contentType) {
      return NextResponse.json(
        { error: "Yalnızca PDF, PNG veya SVG yükleyebilirsiniz" },
        { status: 400 },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Dosya 10 MB'ı geçemez" },
        { status: 400 },
      );
    }

    const supabase = createServiceClient();
    const safeName = file.name.replace(/\s/g, "-");
    const filename = `logos/${Date.now()}-${safeName}`;
    const buffer = await file.arrayBuffer();

    const { error } = await supabase.storage
      .from(UPLOAD_BUCKET)
      .upload(filename, buffer, {
        contentType,
        upsert: false,
      });

    if (error) throw error;

    const { data: signed, error: signError } = await supabase.storage
      .from(UPLOAD_BUCKET)
      .createSignedUrl(filename, 3600);

    if (signError) throw signError;

    return NextResponse.json({
      path: filename,
      previewUrl: signed.signedUrl,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Yükleme başarısız" }, { status: 500 });
  }
}
