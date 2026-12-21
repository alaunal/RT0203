import clsx from "clsx";
import { CalendarDays, MapPin } from "lucide-react";
import { ActivityCover } from "./ActivityCover";
import Link from "next/link";
import { KategoriBadge } from "@/components/ui/primitives";
import type { Aktivitas } from "@/data/aktivitas";
import { dateShort } from "@/lib/format";

export function ActivityCard({ a, featured, heading: Heading = "h3" }: { a: Aktivitas; featured?: boolean; heading?: "h2" | "h3" }) {
  return (
    <Link
      href={`/aktivitas/${a.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-surface shadow-soft ring-1 ring-line/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className={clsx("relative overflow-hidden", featured ? "aspect-[16/9] md:aspect-[2/1]" : "aspect-[16/9]")}>
        <ActivityCover a={a} featured={featured} />
        <div className="absolute inset-0 bg-primary-900/0 transition-colors duration-300 group-hover:bg-primary-900/10" />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex flex-wrap items-center gap-2"><KategoriBadge id={a.kategori} />{a.contoh && <span className="text-xs text-muted">Contoh · Ilustrasi AI</span>}</div>
        <Heading className={clsx("line-clamp-2 font-semibold text-ink transition-colors group-hover:text-primary-700", featured ? "text-[22px] leading-[30px]" : "text-[20px] leading-7")}>{a.judul}</Heading>
        <p className="line-clamp-3 text-muted">{a.ringkasan}</p>
        <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" /> {dateShort(a.tanggal)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" /> {a.lokasi}
          </span>
        </p>
      </div>
    </Link>
  );
}
