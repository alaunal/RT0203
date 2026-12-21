import type { CSSProperties } from "react";
import { CalendarDays, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { ActivityCover } from "@/components/sections/ActivityCover";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActivityCard } from "@/components/sections/ActivityCard";
import { Gallery } from "@/components/sections/Gallery";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { KategoriBadge, PageHeader, Section } from "@/components/ui/primitives";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { aktivitas, aktivitasSorted, activityCoverPhotos, type Aktivitas } from "@/data/aktivitas";
import { kategori } from "@/data/kategori";
import { site } from "@/data/site";
import { dateLong } from "@/lib/format";
import { absUrl, areaId, orgId, pageMeta, websiteId } from "@/lib/seo";

export function generateStaticParams() {
  return aktivitas.map((a) => ({ slug: a.slug }));
}

function shareImage(a: Aktivitas) {
  const photos = activityCoverPhotos(a);
  if (photos.length === 1) {
    const photo = photos[0];
    return {
      url: absUrl(photo.src),
      alt: photo.alt,
      ...(!a.contoh && "width" in photo && { width: photo.width, height: photo.height }),
    };
  }

  return {
    url: absUrl(`/aktivitas/${a.slug}/opengraph-image`),
    alt: photos.map((photo) => photo.alt).join(" · "),
    width: 1200,
    height: 630,
    type: "image/jpeg",
  };
}

export async function generateMetadata({ params }: PageProps<"/aktivitas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = aktivitas.find((x) => x.slug === slug);
  if (!a) return {};
  return pageMeta({
    title: a.contoh ? `Contoh · ${a.judul}` : a.judul,
    example: a.contoh,
    description: a.ringkasan,
    path: `/aktivitas/${a.slug}`,
    type: a.contoh ? "website" : "article",
    image: shareImage(a),
    section: kategori[a.kategori].label,
  });
}

export default async function AktivitasDetail({ params }: PageProps<"/aktivitas/[slug]">) {
  const { slug } = await params;
  const a = aktivitas.find((x) => x.slug === slug);
  if (!a) notFound();

  const terkait = aktivitasSorted
    .filter((x) => x.slug !== a.slug && !x.contoh)
    .sort((x, y) => Number(y.kategori === a.kategori) - Number(x.kategori === a.kategori))
    .slice(0, 3);
  const path = `/aktivitas/${a.slug}`;
  const url = absUrl(path);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#artikel`,
    url,
    isPartOf: { "@id": websiteId },
    mainEntityOfPage: url,
    headline: a.judul,
    description: a.ringkasan,
    articleSection: kategori[a.kategori].label,
    image: [...new Set([shareImage(a).url, absUrl(a.cover), ...a.foto.map((f) => absUrl(f.src))])],
    temporalCoverage: a.tanggal,
    inLanguage: "id-ID",
    contentLocation: { "@type": "Place", name: a.lokasi, containedInPlace: { "@id": areaId } },
    author: { "@type": "Organization", "@id": orgId, name: site.namaRt, url: absUrl("/") },
    publisher: { "@type": "Organization", "@id": orgId, name: site.namaRt, logo: { "@type": "ImageObject", url: absUrl("/pwa-icon/512") } },
  };

  return (
    <>
      {!a.contoh && <JsonLd data={articleLd} />}
      <PageHeader title={a.judul} crumbs={[{ label: "Beranda", href: "/" }, { label: "Aktivitas", href: "/aktivitas" }, { label: a.judul }]} />
      <Section>
        <article className="mx-auto max-w-3xl">
          {/* Sampul = elemen LCP: animasi CSS + preload, tidak menunggu hidrasi JS. */}
          <div style={{ "--d": "0.15s" } as CSSProperties} className="relative -mt-28 aspect-[16/9] animate-rise overflow-hidden rounded-lg shadow-lift md:-mt-32">
            <ActivityCover a={a} preload />
          </div>
          <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-muted">
            <KategoriBadge id={a.kategori} />
            {a.contoh && <span>Contoh artikel · Ilustrasi AI</span>}
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" /> <time dateTime={a.tanggal}>{dateLong(a.tanggal)}</time></span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" /> {a.lokasi}</span>
          </Reveal>
          <p className="mt-6 text-xl font-medium leading-8">{a.ringkasan}</p>
          <Stagger className="mt-6 space-y-5 text-lg leading-[30px]" stagger={0.1}>
            {a.isi.map((p) => (
              <StaggerItem as="div" key={p}>
                {p.startsWith("## ") ? <h2 className="pt-3 text-2xl font-bold">{p.slice(3)}</h2> : <p>{p}</p>}
              </StaggerItem>
            ))}
          </Stagger>

          {a.kategori === "bank-sampah" && (
            <Link href="/panduan/cara-menabung-di-bank-sampah" className="mt-6 inline-block font-semibold text-primary-700 underline">
              Baca panduan menabung di bank sampah
            </Link>
          )}
          {a.foto.length > 0 && (
            <div className="mt-10">
              <h2 className="mb-4 text-xl font-semibold">Galeri</h2>
              <Gallery images={a.foto} />
            </div>
          )}

          <Reveal className="mt-10 border-t border-line pt-6">
            <ShareButtons url={url} title={a.judul} text={`${a.judul} — ${site.namaRt}`} />
          </Reveal>
        </article>
      </Section>

      <Section alt>
        <h2 className="mb-8 text-[24px] font-bold md:text-[32px]">Aktivitas terkait</h2>
        <Stagger className={terkait.length === 2 ? "grid gap-6 md:grid-cols-2" : "grid gap-6 md:grid-cols-2 lg:grid-cols-3"}>
          {terkait.map((x) => (
            <StaggerItem key={x.slug}>
              <ActivityCard a={x} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  );
}
