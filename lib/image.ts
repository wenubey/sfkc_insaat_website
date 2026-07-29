import sharp from "sharp";

export type OptimizedImage = {
  buffer: Buffer;
  contentType: string;
  extension: string;
};

export async function optimizeImage(
  file: File,
  opts: { maxWidth?: number; jpegQuality?: number } = {}
): Promise<OptimizedImage> {
  const maxWidth = opts.maxWidth ?? 1920;
  const jpegQuality = opts.jpegQuality ?? 82;

  const input = Buffer.from(await file.arrayBuffer());
  const image = sharp(input, { failOn: "none" }).rotate();
  const meta = await image.metadata();
  const isPng = (meta.format || "").toLowerCase() === "png";

  let pipeline = image;
  if ((meta.width ?? 0) > maxWidth) {
    pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
  }

  if (isPng) {
    const buffer = await pipeline.png({ compressionLevel: 9 }).toBuffer();
    return { buffer, contentType: "image/png", extension: "png" };
  }
  const buffer = await pipeline
    .jpeg({ quality: jpegQuality, mozjpeg: true })
    .toBuffer();
  return { buffer, contentType: "image/jpeg", extension: "jpg" };
}

export function sanitizeBasename(name: string): string {
  return (
    name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9._-]/g, "_") || "image"
  );
}
