// app/tentang/page.js
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Focus,
  RefreshCw,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Tentang — ide.bidikan",
};

const prinsipPlatform = [
  {
    ikon: Focus,
    judul: "Kejelasan Teknis",
    deskripsi:
      "Setiap referensi langsung mencantumkan sudut kamera, jarak fokus lensa, dan posisi berdiri tanpa istilah berbelit.",
  },
  {
    ikon: RefreshCw,
    judul: "Adaptif di Berbagai Venue",
    deskripsi:
      "Dirancang agar tetap relevan baik untuk ruangan kelas sempit, aula seminar, hingga area terbuka.",
  },
  {
    ikon: Sparkles,
    judul: "Fokus Pada Momen",
    deskripsi:
      "Mengurangi kebingungan mencari gaya saat acara berlangsung sehingga fotografer fokus menangkap ekspresi.",
  },
];

export default function TentangPage() {
  return (
    <div className="w-full px-4 py-8 sm:px-8 lg:px-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-neutral-400"
      >
        <Link href="/" className="transition hover:text-neutral-950">
          Beranda
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span className="font-medium text-neutral-950">Tentang</span>
      </nav>

      {/* Pernyataan Editorial */}
      <section className="mt-6 max-w-2xl space-y-3">
        <span className="inline-block rounded-md border border-neutral-200 px-2.5 py-1 text-[11px] font-medium text-neutral-500">
          Tentang ide.bidikan
        </span>
        <h1 className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
          ide.bidikan dibangun dari gagasan sederhana:{" "}
          <span className="text-neutral-400">
            merencanakan sudut foto seharusnya terasa jelas, bukan
            membingungkan.
          </span>
        </h1>
        <p className="text-xs leading-relaxed text-neutral-600 sm:text-sm">
          Platform ini berfungsi sebagai buku saku digital bagi divisi
          publikasi, dokumentasi, dan fotografer lapangan untuk menyusun daftar
          bidikan terstruktur sebelum kegiatan dimulai.
        </p>
      </section>

      {/* 3 Pilar Kartu */}
      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {prinsipPlatform.map((item) => {
          const Ikon = item.ikon;
          return (
            <div
              key={item.judul}
              className="rounded-lg border border-neutral-200 bg-white p-5"
            >
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-950 text-neutral-950">
                <Ikon className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <h2 className="mt-4 text-sm font-semibold text-neutral-950">
                {item.judul}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                {item.deskripsi}
              </p>
            </div>
          );
        })}
      </section>

      {/* Informasi Proyek & Aksi */}
      {/* <section className="mt-10 flex flex-col justify-between gap-4 rounded-lg border border-neutral-200 p-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-neutral-950">
            Proyek Mandiri — Praktikum Pemrograman Web (Modul 3)
          </p>
          <p className="text-xs text-neutral-500">
            Dibangun menggunakan Next.js 16 App Router, Server &amp; Client
            Components, dan Tailwind CSS.
          </p>
        </div>
        <Link
          href="/katalog"
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 px-4 py-2 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
        >
          <span>Mulai Eksplorasi</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </section> */}
    </div>
  );
}
