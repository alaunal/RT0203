import { aktivitasSorted } from "@/data/aktivitas";
import { ogImage } from "@/lib/og";

export const alt = "Aktivitas warga RT 02 / RW 03 Jatiluhur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export default function Image() {
  return ogImage({
    eyebrow: "Aktivitas Warga",
    title: "Kabar & dokumentasi kegiatan warga",
    photo: aktivitasSorted.find((a) => !a.contoh)?.cover ?? "/images/hero-drone-sunset-rt.jpg",
    subtitle: "Kompos rumahan, perbaikan jalan, dan kerja bakti di Jatiluhur.",
  });
}
