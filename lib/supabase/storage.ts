import "server-only";

import { createServiceClient } from "@/lib/supabase/service";

const STL_BUCKET = "stl-files";

/**
 * Returns a time-limited signed URL for a private STL object path.
 */
export async function getSignedStlUrl(
  objectPath: string,
  expiresInSeconds = 3600,
): Promise<string | null> {
  if (!objectPath || objectPath.startsWith("http")) {
    // Legacy: full URL stored — return as-is (may expire if it was signed)
    return objectPath.startsWith("http") ? objectPath : null;
  }
  const supabase = createServiceClient();
  const { data, error } = await supabase.storage
    .from(STL_BUCKET)
    .createSignedUrl(objectPath, expiresInSeconds);
  if (error) return null;
  return data.signedUrl;
}
