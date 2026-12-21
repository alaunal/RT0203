import { TriangleAlert } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { dokumen } from "@/data/dokumen";
import { DokumenList } from "@/components/sections/DokumenList";
import { Reveal } from "@/components/ui/motion";
import { PageHeader, Section } from "@/components/ui/primitives";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMeta, webPageLd } from "@/lib/seo";

const pageInfo = {
  title: "Dokumen & Arsip",
  description: "Unduh contoh formulir surat pengantar, laporan kas, notulen rapat, dan peraturan lingkungan RT 02 RW 03 Jatiluhur, Jatiasih, Kota Bekasi.",
  path: "/dokumen",
};

export const metadata: Metadata = pageMeta(pageInfo);

export default function DokumenPage() {
  return (
    <>
      <JsonLd data={webPageLd(pageInfo, [...dokumen].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).map((d) => ({ name: d.judul, path: d.file })))} />
      <PageHeader title="Dokumen & Arsip" intro="Semua berkas di halaman ini merupakan contoh. Untuk dokumen yang berlaku, hubungi pengurus RT." crumbs={[{ label: "Beranda", href: "/" }, { label: "Dokumen" }]} />
      <Section>
        <p className="mb-6">Untuk melihat transaksi yang tercatat, buka <Link href="/kas" className="font-semibold text-primary-700 underline">laporan kas RT</Link>.</p>
        <Reveal>
          <DokumenList />
        </Reveal>
        <Reveal className="mt-8 flex gap-3 rounded-lg border-l-4 border-warning bg-accent-100 p-4 text-[14px] text-accent-700">
          <TriangleAlert className="size-5 shrink-0" />
          Dokumen yang memuat data pribadi warga (NIK, KK, alamat per warga) tidak dipublikasikan di website.
        </Reveal>
      </Section>
    </>
  );
}
