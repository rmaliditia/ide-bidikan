// app/panduan/page.js
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  ChevronRight,
  Eye,
  Grid,
  Sun,
} from "lucide-react";

export const metadata = {
  title: "Panduan Framing & Angle — ide.bidikan",
};

const aturanDasar = [
  {
    ikon: Eye,
    judul: "Variasi Ketinggian Kamera",
    detail:
      "Hindari mengambil seluruh foto dari posisi berdiri sejajar mata. Turunkan kamera untuk memberi kesan megah (Low-Angle) atau naikkan sedikit untuk merapikan latar meja kerja (High-Angle).",
  },
  {
    ikon: Camera,
    judul: "Hierarki Jarak Lensa (24mm – 85mm)",
    detail:
      "Gunakan 24mm untuk menjelaskan suasana lokasi acara, 35mm untuk interaksi kelompok kecil, dan 50mm–85mm untuk ekspresi wajah tanpa mengganggu kenyamanan subjek.",
  },
  {
    ikon: Grid,
    judul: "Ruang Pandang (Lead Room & Headroom)",
    detail:
      "Berikan ruang kosong lebih luas di arah pandangan subjek dan sisakan jarak proporsional di atas kepala agar bingkai tidak terasa sesak.",
  },
  {
    ikon: Sun,
    judul: "Prioritas Arah Cahaya",
    detail:
      "Manfaatkan cahaya jendela atau lampu panggung dari sudut 45° samping untuk membentuk dimensi wajah, serta hindari sumber cahaya keras tepat di belakang kamera.",
  },
];

export default function PanduanPage() {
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
        <span className="font-medium text-neutral-950">Panduan Framing</span>
      </nav>

      {/* Header Editorial */}
      <div className="mt-6 max-w-2xl">
        <span className="inline-block rounded-md border border-neutral-200 px-2.5 py-1 text-[11px] font-medium text-neutral-500">
          Prinsip Dasar Dokumentasi
        </span>
        <h1 className="mt-3 text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
          Struktur visual yang rapi dimulai dari pemilihan sudut yang sadar
          tujuan.
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500 sm:text-sm">
          Panduan ringkas berikut membantu tim dokumentasi dan fotografer
          menjaga konsistensi hasil foto dari awal hingga akhir acara.
        </p>
      </div>

      {/* Grid 4 Prinsip */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {aturanDasar.map((item) => {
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
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* CTA ke Katalog */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-neutral-200 p-5">
        <div>
          <h2 className="text-sm font-semibold text-neutral-950">
            Siap mempraktikkan panduan ini di lapangan?
          </h2>
          <p className="mt-0.5 text-xs text-neutral-500">
            Lihat contoh penerapan langsung pada 12 skenario kegiatan di
            katalog.
          </p>
        </div>
        <Link
          href="/katalog"
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 px-4 py-2 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
        >
          <span>Lihat Katalog Angle</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    </div>
  );
}
