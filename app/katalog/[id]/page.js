// app/katalog/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  ChevronRight,
  Compass,
  MapPin,
  Maximize2,
  Sun,
} from "lucide-react";
import { daftarBidikan } from "@/data/bidikan";
import TombolSimpan from "@/components/TombolSimpan";

export function generateStaticParams() {
  return daftarBidikan.map((item) => ({ id: item.id }));
}

export default async function DetailBidikanPage({ params }) {
  const { id } = await params;
  const bidikan = daftarBidikan.find((item) => item.id === id);

  if (!bidikan) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-400"
      >
        <Link href="/" className="transition hover:text-neutral-950">
          Beranda
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        <Link href="/katalog" className="transition hover:text-neutral-950">
          Katalog Angle
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span className="font-medium text-neutral-950">{bidikan.judul}</span>
      </nav>

      <div>
        <Link
          href="/katalog"
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-3 py-1.5 text-xs text-neutral-600 transition hover:border-neutral-950 hover:text-neutral-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Kembali ke Katalog</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
            <img
              src={bidikan.gambar}
              alt={bidikan.judul}
              className="aspect-4/5 w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-neutral-950 px-2.5 py-1 text-[11px] font-medium text-neutral-950">
                {bidikan.kategori}
              </span>
              <span className="rounded-md border border-neutral-200 px-2.5 py-1 text-[11px] text-neutral-500">
                {bidikan.angle}
              </span>
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                {bidikan.judul}
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                {bidikan.ringkasan}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-neutral-200 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                  <Camera
                    className="h-3.5 w-3.5 text-neutral-950"
                    strokeWidth={1.75}
                  />
                  <span>Rekomendasi Lensa</span>
                </div>
                <p className="mt-1 text-xs font-medium text-neutral-950">
                  {bidikan.lensa}
                </p>
              </div>

              <div className="rounded-lg border border-neutral-200 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                  <Maximize2
                    className="h-3.5 w-3.5 text-neutral-950"
                    strokeWidth={1.75}
                  />
                  <span>Ukuran Framing</span>
                </div>
                <p className="mt-1 text-xs font-medium text-neutral-950">
                  {bidikan.framing}
                </p>
              </div>

              <div className="rounded-lg border border-neutral-200 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                  <Sun
                    className="h-3.5 w-3.5 text-neutral-950"
                    strokeWidth={1.75}
                  />
                  <span>Karakter Cahaya</span>
                </div>
                <p className="mt-1 text-xs font-medium text-neutral-950">
                  {bidikan.cahaya}
                </p>
              </div>

              <div className="rounded-lg border border-neutral-200 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                  <MapPin
                    className="h-3.5 w-3.5 text-neutral-950"
                    strokeWidth={1.75}
                  />
                  <span>Posisi Berdiri</span>
                </div>
                <p className="mt-1 text-xs font-medium text-neutral-950">
                  {bidikan.lokasi}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-neutral-200 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-950">
                <Compass className="h-4 w-4" strokeWidth={1.75} />
                <span>Arahan Eksekusi di Lapangan</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-600">
                {bidikan.arahanLapangan.map((poin, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 text-[11px] font-medium text-neutral-400">
                      0{idx + 1}.
                    </span>
                    <span>{poin}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-5">
            <TombolSimpan judulBidikan={bidikan.judul} />
          </div>
        </div>
      </div>
    </div>
  );
}
