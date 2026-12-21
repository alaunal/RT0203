import type { MetadataRoute } from "next";
import { aktivitasSorted } from "@/data/aktivitas";
import { dokumen } from "@/data/dokumen";
import { laporanInfo } from "@/data/kas";
import { panduan } from "@/data/panduan";
import { absUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Tanggal kegiatan dan tanggal pembaruan artikel bisa berbeda.
  return [
    { url: absUrl("/"), images: [absUrl("/images/hero-drone-sunset-rt.jpg")] },
    { url: absUrl("/aktivitas") },
    { url: absUrl("/jadwal") },
    { url: absUrl("/kas"), lastModified: laporanInfo.diperbarui },
    { url: absUrl("/dokumen"), lastModified: dokumen.map((d) => d.tanggal).sort().at(-1) },
    { url: absUrl("/panduan"), lastModified: panduan.map((p) => p.diperbarui).sort().at(-1) },
    ...aktivitasSorted.filter((a) => !a.contoh).map((a) => ({
      url: absUrl(`/aktivitas/${a.slug}`),
      images: [...new Set([a.cover, ...a.foto.map((f) => f.src)])].map((src) => absUrl(src)),
    })),
    ...panduan.map((p) => ({
      url: absUrl(`/panduan/${p.slug}`),
      lastModified: p.diperbarui,
      images: [absUrl(p.cover)],
    })),
  ];
}
