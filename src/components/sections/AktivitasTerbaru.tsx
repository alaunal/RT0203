import clsx from "clsx";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { btn, Section, SectionHeader } from "@/components/ui/primitives";
import { aktivitasSorted } from "@/data/aktivitas";
import { ActivityCard } from "./ActivityCard";

export function AktivitasTerbaru() {
  const items = aktivitasSorted.filter((a) => !a.contoh).slice(0, 5);
  return (
    <Section id="aktivitas" alt>
      <SectionHeader
        eyebrow="Aktivitas Terbaru"
        title="Kabar dari lingkungan kita"
        intro="Cerita warga Jatiluhur tentang pengolahan sampah dapur, perbaikan jalan, dan kerja bakti."
        link={{ href: "/aktivitas", label: "Lihat semua aktivitas" }}
      />
      <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
        {items.map((a, i) => (
          <StaggerItem key={a.slug} className={clsx(i === 0 && "md:col-span-2", items.length !== 5 && "lg:col-span-1")}>
            <ActivityCard a={a} featured={i === 0 && items.length === 5} />
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal className="mt-10 text-center md:hidden">
        <Link href="/aktivitas" className={clsx(btn.base, btn.outline)}>
          Lihat semua aktivitas
        </Link>
      </Reveal>
    </Section>
  );
}
