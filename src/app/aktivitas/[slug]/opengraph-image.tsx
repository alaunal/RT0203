import { join } from "node:path";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import sharp from "sharp";
import { aktivitas, activityCoverPhotos } from "@/data/aktivitas";

export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return aktivitas.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = aktivitas.find((x) => x.slug === slug);
  if (!a) notFound();

  const jpeg = await renderCover(activityCoverPhotos(a).map((photo) => photo.src));
  return new Response(jpeg, { headers: { "Content-Type": contentType } });
}

async function renderCover(photos: string[]) {
  "use cache";
  cacheLife("max");

  const gap = 6;
  const width = (size.width - gap * (photos.length - 1)) / photos.length;
  const panels = await Promise.all(photos.map(async (src, index) => ({
    input: await sharp(join(process.cwd(), "public", src))
      .resize(width, size.height, { fit: "cover" })
      .png()
      .toBuffer(),
    left: index * (width + gap),
    top: 0,
  })));
  const jpeg = await sharp({ create: { ...size, channels: 3, background: "white" } })
    .composite(panels)
    .jpeg({ quality: 85 })
    .toBuffer();

  return new Uint8Array(jpeg);
}
