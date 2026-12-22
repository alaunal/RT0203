import { AktivitasTerbaru } from "@/components/sections/AktivitasTerbaru";
import { BankSampah } from "@/components/sections/BankSampah";
import { Dokumen } from "@/components/sections/Dokumen";
import { Hero } from "@/components/sections/Hero";
import { JadwalKegiatan } from "@/components/sections/JadwalKegiatan";
import { KarangTaruna } from "@/components/sections/KarangTaruna";
import { KasRingkasan } from "@/components/sections/KasRingkasan";
import { Lokasi } from "@/components/sections/Lokasi";
import { PanduanSection } from "@/components/sections/PanduanSection";
import { Pengurus } from "@/components/sections/Pengurus";
import { VideoKompos } from "@/components/sections/VideoKompos";
import { VisiMisi } from "@/components/sections/VisiMisi";
import { JsonLd } from "@/components/ui/JsonLd";
import { aktivitasSorted } from "@/data/aktivitas";
import { absUrl, areaId, siteDescription, webPageLd } from "@/lib/seo";
import { ringkasanKas } from "@/data/kas";
import { site } from "@/data/site";

export default function Home() {
  const { now } = ringkasanKas();
  const dokumentasi = aktivitasSorted.filter((a) => !a.contoh);
  return (
    <>
      <JsonLd data={{
        ...webPageLd({ path: "/", title: site.namaRt, description: siteDescription }),
        mentions: {
          "@type": "Place",
          "@id": absUrl("/#lokasi"),
          name: site.lokasiPatokan,
          containedInPlace: { "@id": areaId },
          hasMap: site.googleMapsUrl,
          geo: { "@type": "GeoCoordinates", latitude: site.lat, longitude: site.lng },
        },
      }} />
      <Hero saldo={now.saldo} jumlahKegiatan={dokumentasi.length} />
      <Lokasi />
      <AktivitasTerbaru />
      <VideoKompos />
      <JadwalKegiatan />
      <VisiMisi />
      <Pengurus />
      <KasRingkasan />
      <KarangTaruna />
      <BankSampah />
      <Dokumen />
      <PanduanSection />
    </>
  );
}
