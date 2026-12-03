// app/katalog/page.js
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import KatalogExplorer from "@/components/KatalogExplorer";

export const metadata = {
  title: "Katalog Angle & Pose — ide.bidikan",
};

export default function KatalogPage() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb agar pengguna tahu posisi halaman */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-neutral-400"
      >
        <Link href="/" className="transition hover:text-neutral-950">
          Beranda
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span className="font-medium text-neutral-950">Katalog Angle</span>
      </nav>

      {/* Judul Halaman (Maksimal semibold) */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
            Katalog Angle &amp; Arahan Pose
          </h1>
          <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
            Pilih kategori acara atau cari teknik pengambilan gambar untuk
            melihat detail posisi kamera.
          </p>
        </div>
      </div>

      <KatalogExplorer />
    </div>
  );
}
