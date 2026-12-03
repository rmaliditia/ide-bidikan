// app/page.js
import Link from "next/link";
import { ArrowUpRight, Compass, Layers, Sparkles } from "lucide-react";
import GaleriSejajar from "@/components/GaleriSejajar";

const ringkasanAlur = [
  {
    ikon: Compass,
    judul: "Tentukan Sudut Bidik",
    deskripsi:
      "Pilih sudut kamera sesuai dinamika ruangan agar dokumentasi tidak monoton dari satu ketinggian saja.",
  },
  {
    ikon: Layers,
    judul: "Sesuaikan Focal Length",
    deskripsi:
      "Gunakan panduan jarak lensa untuk membedakan momen suasana lebar dengan ekspresi detail subjek.",
  },
  {
    ikon: Sparkles,
    judul: "Susun Shot List Cepat",
    deskripsi:
      "Simpan referensi bidikan wajib ke daftar pribadi sebelum acara dimulai agar tidak ada momen terlewat.",
  },
];

export default function BerandaPage() {
  return (
    <div className="w-full px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
      {/* Hero Section — Satu-satunya area yang menggunakan font-bold */}
      <section className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-3 py-1 text-[11px] font-medium tracking-wider text-neutral-500 uppercase">
          <Sparkles className="h-3 w-3 text-neutral-950" strokeWidth={1.75} />
          Visual Shot List & Angle Directory
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
          Referensi Angle &amp; Framing untuk Setiap Momen Kegiatan
        </h1>

        <p className="mt-3 text-xs leading-relaxed text-neutral-500 sm:text-sm">
          Kurasi sudut pengambilan gambar, arahan pose natural, dan catatan
          teknis pencahayaan untuk dokumentasi seminar, workshop, panggung,
          hingga potret.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 bg-transparent px-4 py-2 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
          >
            <span>Buka Katalog Lengkap</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
          <Link
            href="/panduan"
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-transparent px-4 py-2 text-xs font-normal text-neutral-600 transition hover:border-neutral-950 hover:text-neutral-950"
          >
            <span>Pelajari Panduan Framing</span>
          </Link>
        </div>
      </section>

      {/* Galeri Foto Sejajar Horizontal */}
      <section aria-label="Kurasi Bidikan Pilihan" className="mt-10">
        <GaleriSejajar />
      </section>

      {/* Seksi 3 Prinsip Singkat (Terinspirasi Referensi Nura) */}
      <section className="mt-16 border-t border-neutral-200 pt-12">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
              Alur Kerja Lapangan
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-neutral-950">
              Rencanakan bidikan sebelum menekan rana.
            </h2>
          </div>
          <Link
            href="/tentang"
            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 hover:underline"
          >
            <span>Tentang ide.bidikan</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {ringkasanAlur.map((poin) => {
            const Ikon = poin.ikon;
            return (
              <div
                key={poin.judul}
                className="rounded-lg border border-neutral-200 bg-white p-5"
              >
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-950 text-neutral-950">
                  <Ikon className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-neutral-950">
                  {poin.judul}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                  {poin.deskripsi}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
