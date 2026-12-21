import Link from "next/link";
import type { Metadata } from "next";
import { CalendarLoader } from "@/components/sections/CalendarLoader";
import { Reveal } from "@/components/ui/motion";
import { PageHeader, Section } from "@/components/ui/primitives";
import { JsonLd } from "@/components/ui/JsonLd";
import { jadwal } from "@/data/jadwal";
import { dateShort } from "@/lib/format";
import { pageMeta, webPageLd } from "@/lib/seo";

const pageInfo = {
  title: "Jadwal Kegiatan",
  description: "Lihat contoh jadwal kegiatan RT 02 RW 03 Jatiluhur, Kota Bekasi, lengkap dengan waktu WIB dan lokasi posyandu, kerja bakti, serta rapat warga.",
  path: "/jadwal",
};

export const metadata: Metadata = pageMeta(pageInfo);

export default function JadwalPage() {
  return (
    <>
      <JsonLd data={webPageLd(pageInfo)} />
      <PageHeader
        title="Jadwal Kegiatan"
        intro="Kalender ini berisi contoh kegiatan dalam WIB. Konfirmasikan jadwal terbaru kepada pengurus RT."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Jadwal Kegiatan" }]}
      />
      <Section>
        <p className="mb-6">Cari kegiatan yang sudah berlangsung? Lihat <Link href="/aktivitas" className="font-semibold text-primary-700 underline">dokumentasi kegiatan warga</Link>.</p>
        <Reveal>
          <CalendarLoader height={760} />
        </Reveal>
        <details className="mt-6 rounded-lg border border-line p-5">
          <summary className="cursor-pointer font-semibold">Daftar contoh kegiatan dan lokasi</summary>
          <ul className="mt-4 divide-y divide-line">
            {jadwal.map((j) => (
              <li key={j.id} className="py-3">
                <strong>{j.judul}</strong> · {j.lokasi}
                <p className="text-sm text-muted">
                  <time dateTime={j.mulai}>{dateShort(j.mulai.slice(0, 10))}, {j.mulai.slice(11, 16)}</time>
                  {" – "}<time dateTime={j.selesai}>{j.selesai.slice(11, 16)}</time> WIB
                </p>
              </li>
            ))}
          </ul>
        </details>
      </Section>
    </>
  );
}
