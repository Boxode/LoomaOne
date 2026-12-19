import { AVATAR_MAX_INPUT_BYTES, AVATAR_OUTPUT_SIZE } from "./account-validation";

export type AvatarError = "bad_type" | "too_big" | "decode_failed";

const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

/**
 * Re-encodes a user-picked image as a square 256 px WebP. Decoding and redrawing on a canvas
 * drops EXIF/GPS metadata and any payload hidden in the original file; only pixels survive.
 */
export async function processAvatar(file: File): Promise<Blob> {
  if (!ALLOWED_TYPES.includes(file.type)) throw new Error("bad_type" satisfies AvatarError);
  if (file.size > AVATAR_MAX_INPUT_BYTES) throw new Error("too_big" satisfies AvatarError);

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("decode_failed" satisfies AvatarError);
  }

  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = AVATAR_OUTPUT_SIZE;
  canvas.height = AVATAR_OUTPUT_SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("decode_failed" satisfies AvatarError);
  context.drawImage(
    bitmap,
    (bitmap.width - side) / 2,
    (bitmap.height - side) / 2,
    side,
    side,
    0,
    0,
    AVATAR_OUTPUT_SIZE,
    AVATAR_OUTPUT_SIZE
  );
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.86)
  );
  if (!blob || blob.type !== "image/webp") throw new Error("decode_failed" satisfies AvatarError);
  return blob;
}
