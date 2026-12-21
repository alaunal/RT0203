import type { Metadata } from "next";
import { PanduanCard } from "@/components/sections/PanduanCard";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { PageHeader, Section } from "@/components/ui/primitives";
import { panduan } from "@/data/panduan";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMeta, webPageLd } from "@/lib/seo";

const pageInfo = {
  title: "Panduan Warga",
  description: "Contoh panduan untuk warga RT 02 RW 03 Jatiluhur, Kota Bekasi, tentang surat pengantar, lapor tamu, ronda, bank sampah, dan pindah datang.",
  path: "/panduan",
};

export const metadata: Metadata = pageMeta(pageInfo);

export default function PanduanPage() {
  return (
    <>
      <JsonLd data={webPageLd(pageInfo, panduan.map((p) => ({ name: p.judul, path: `/panduan/${p.slug}` })))} />
      <PageHeader title="Panduan Warga" intro="Contoh panduan untuk warga Jatiluhur. Konfirmasikan persyaratan terbaru kepada pengurus RT atau kelurahan." crumbs={[{ label: "Beranda", href: "/" }, { label: "Panduan" }]} />
      <Section>
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {panduan.map((p) => (
            <StaggerItem key={p.slug}>
              <PanduanCard heading="h2" p={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  );
}
