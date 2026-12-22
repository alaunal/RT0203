"use client";

import { ArrowRight, ArrowUpRight, Play, Sprout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const videoId = "_vbyS3jn4Qo";

export function VideoKompos() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="video-kompos"
      aria-labelledby="judul-video-kompos"
      className="bg-linear-to-br from-primary-700 via-primary-900 to-primary-900 text-white"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div>
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-widest text-accent-400">
            <Sprout aria-hidden="true" className="size-5" />
            Video penyuluhan bank sampah
          </p>
          <h2 id="judul-video-kompos" className="mt-4 text-3xl leading-tight font-bold tracking-tight md:text-5xl">
            Dari Dapur <span className="text-accent-400 lg:block">Jadi Berkah</span>
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-primary-50 md:text-lg">
            Bagaimana cara membuat kompos dari sisa sayur, kulit buah, dan ampas kopi?
            Ikuti penjelasan Bapak Oki Pulungan di Kedai Kopi Yojo.
          </p>
          <Link
            href="/aktivitas/penyuluhan-bank-sampah"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-accent-400 underline-offset-4 hover:underline"
          >
            Baca cerita kegiatan <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div>
          <div className="relative aspect-video overflow-hidden rounded-lg bg-black shadow-xl ring-1 ring-white/20">
            {playing ? (
              <iframe
                className="size-full"
                title="Dari Dapur Jadi Berkah – Belajar Membuat Kompos"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                aria-label="Putar video Dari Dapur Jadi Berkah"
                onClick={() => setPlaying(true)}
                className="group relative grid size-full cursor-pointer place-items-center rounded-lg focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent-400"
              >
                <Image
                  src="/images/kompos.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1200px) 663px, (min-width: 1024px) 56vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
                <span className="relative grid size-16 place-items-center rounded-full bg-accent-400 text-primary-900 shadow-xl ring-8 ring-white/20 group-hover:bg-white md:size-20">
                  <Play aria-hidden="true" className="ml-1 size-7 fill-current md:size-9" />
                </span>
              </button>
            )}
          </div>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-fit items-center gap-1 text-sm font-semibold text-primary-100 hover:underline"
          >
            Buka di YouTube <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
