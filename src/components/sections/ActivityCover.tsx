import Image from "next/image";
import type { Aktivitas } from "@/data/aktivitas";

export function ActivityCover({ a, preload, featured }: { a: Aktivitas; preload?: boolean; featured?: boolean }) {
  const cover = a.foto.find((photo) => photo.src === a.cover);
  // Tiga foto tegak mengisi sampul lebar tanpa memotong bagian atas dan bawah foto utama.
  const photos = cover && cover.height > cover.width && a.foto.length >= 3
    ? [a.foto[1], cover, a.foto.at(-1)!]
    : [cover ?? { src: a.cover, alt: a.judul }];

  return (
    <div className="absolute inset-0 flex gap-1 overflow-hidden">
      {photos.map(({ src, alt }) => (
        <div key={src} className="relative flex-1">
          <Image
            src={src}
            alt={alt}
            fill
            preload={preload}
            sizes={photos.length > 1 ? "(min-width:768px) 256px, 33vw" : preload || featured ? "(min-width:768px) 768px, 100vw" : "(min-width:1024px) 380px, (min-width:768px) 50vw, 100vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
}
