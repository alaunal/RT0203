"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { Aktivitas } from "@/data/aktivitas";
import { useState } from "react";

const PhotoLightbox = dynamic(() => import("./PhotoLightbox"), { ssr: false });

export function Gallery({ images }: { images: Aktivitas["foto"] }) {
  const [index, setIndex] = useState(-1);
  return (
    <>
      <div className="flex flex-wrap gap-3">
        {images.map(({ src, width, height, alt }, i) => (
          <motion.button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            style={{ aspectRatio: width / height, flex: `1 1 ${(width / height) * 170}px` }}
            className="group relative max-h-80 cursor-zoom-in overflow-hidden rounded-lg shadow-soft"
            aria-label={`Perbesar foto ${i + 1}, ${alt}`}
          >
            <Image src={src} alt={alt} fill sizes="(min-width:768px) 384px, 100vw" className="object-contain bg-surface" />
          </motion.button>
        ))}
      </div>
      {index >= 0 && <PhotoLightbox index={index} close={() => setIndex(-1)} slides={images.map(({ src, alt }) => ({ src, alt, title: alt }))} />}
    </>
  );
}
