import type { Metadata } from "next";
import { site } from "@/data/site";

/** URL publik situs. Set `NEXT_PUBLIC_SITE_URL` saat deploy ke domain lain (mis. preview Vercel). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${site.domain}`).replace(/\/$/, "");

export const absUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const siteDescription = `Kabar warga ${site.namaRt}, Jatiasih, Kota Bekasi. Lihat dokumentasi kegiatan, laporan kas, panduan warga, dan contoh dokumen RT.`;

export const keywords = [
  "RT 02 RW 03",
  "RT 02 Jatiluhur",
  "Jatiluhur",
  "Jatiasih",
  "Kota Bekasi",
  "website RT",
  "kas RT",
  "bank sampah Jatiluhur",
  "Karang Taruna Jatiluhur",
  "kegiatan warga",
  "surat pengantar RT",
];

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  example?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  image?: { url: string; alt: string; width?: number; height?: number; type?: string };
};

/**
 * Metadata lengkap per halaman. Next.js menimpa objek `openGraph`/`twitter`
 * induk secara utuh (bukan deep merge), jadi semua field diisi ulang di sini.
 * Jika image kosong, Next.js memakai gambar dari segmen rute.
 */
export function pageMeta({ title, description, path, type = "website", publishedTime, modifiedTime, section, image, example }: PageMetaInput): Metadata {
  return {
    title,
    description,
    ...(example && { robots: { index: false, follow: true } }),
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "id_ID",
      siteName: site.namaRt,
      url: path,
      title,
      description,
      ...(image && { images: [image] }),
      ...(type === "article" && { publishedTime, modifiedTime, section, authors: [site.namaRt] }),
    },
    twitter: { card: "summary_large_image", title, description, ...(image && { images: [image] }) },
  };
}

/** Serialisasi JSON-LD aman untuk disisipkan di <script> (escape `<`). */
export const ldJson = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

export const orgId = `${siteUrl}/#organisasi`;

export function breadcrumbLd(items: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.path && { item: absUrl(it.path) }),
    })),
  };
}

export const websiteId = absUrl("/#website");
export const areaId = absUrl("/#wilayah");

type PageInfo = Pick<PageMetaInput, "title" | "description" | "path">;

export function webPageLd({ title, description, path }: PageInfo, items?: { name: string; path: string }[]) {
  const url = absUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": items ? "CollectionPage" : "WebPage",
    "@id": url,
    url,
    name: title,
    description,
    inLanguage: "id-ID",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": orgId },
    about: { "@id": areaId },
    ...(items && {
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          url: absUrl(item.path),
        })),
      },
    }),
  };
}
