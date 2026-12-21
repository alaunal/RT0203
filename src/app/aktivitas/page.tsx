import type { Metadata } from "next";
import { aktivitasSorted } from "@/data/aktivitas";
import { AktivitasGrid } from "@/components/sections/AktivitasGrid";
import { PageHeader, Section } from "@/components/ui/primitives";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMeta, webPageLd } from "@/lib/seo";

const pageInfo = {
  title: "Aktivitas Warga",
  description: "Foto dan cerita warga RT 02 RW 03 Jatiluhur, Kota Bekasi, tentang pengolahan sampah dapur, pengecoran Jalan H. Awi, dan perbaikan saluran Jalan Ondoy.",
  path: "/aktivitas",
};

export const metadata: Metadata = pageMeta(pageInfo);

export default function AktivitasPage() {
  return (
    <>
      <JsonLd data={webPageLd(pageInfo, aktivitasSorted.filter((a) => !a.contoh).map((a) => ({ name: a.judul, path: `/aktivitas/${a.slug}` })))} />
      <PageHeader title="Aktivitas Warga" intro="Dokumentasi kegiatan warga Jatiluhur. Artikel berlabel contoh menggunakan ilustrasi AI." crumbs={[{ label: "Beranda", href: "/" }, { label: "Aktivitas" }]} />
      <Section>
        <AktivitasGrid />
      </Section>
    </>
  );
}
