"use client";

import { useCallback, useState, type ReactNode } from "react";

/** Next.js menyimpan halaman lama dalam Activity. Hanya halaman aktif yang memiliki H1. */
export function PageTitle({ children, className }: { children: ReactNode; className: string }) {
  const [active, setActive] = useState(true);
  // React melepas ref ketika halaman disembunyikan dan memasangnya lagi saat kembali.
  const trackPage = useCallback(() => {
    setActive(true);
    return () => setActive(false);
  }, []);

  return (
    <div ref={trackPage} className="contents">
      {active && <h1 className={className}>{children}</h1>}
    </div>
  );
}
