import { Reveal } from "@/components/ui/motion";
import { Section, SectionHeader } from "@/components/ui/primitives";
import { CalendarLoader } from "./CalendarLoader";

export function JadwalKegiatan() {
  return (
    <Section id="jadwal">
      <SectionHeader
        eyebrow="Jadwal Kegiatan"
        title="Contoh kalender kegiatan warga"
        intro="Pilih kegiatan untuk melihat waktu dan tempat. Konfirmasikan jadwal aktual kepada pengurus RT."
        link={{ href: "/jadwal", label: "Buka kalender penuh" }}
      />
      <Reveal>
        <CalendarLoader />
      </Reveal>
    </Section>
  );
}
