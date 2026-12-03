// components/GaleriSejajar.jsx
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera } from "lucide-react";
import { daftarBidikan, daftarKategori } from "@/data/bidikan";

export default function GaleriSejajar() {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const railRef = useRef(null);

  const hasilFilter =
    kategoriAktif === "Semua"
      ? daftarBidikan
      : daftarBidikan.filter((item) => item.kategori === kategoriAktif);

  const geserRail = (arah) => {
    if (!railRef.current) return;
    const jarak = arah === "kiri" ? -340 : 340;
    railRef.current.scrollBy({ left: jarak, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      {/* Bar Filter Kategori (Tombol Stroke) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {daftarKategori.map((kategori) => {
          const aktif = kategoriAktif === kategori;
          return (
            <button
              key={kategori}
              type="button"
              onClick={() => setKategoriAktif(kategori)}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs transition ${
                aktif
                  ? "border-neutral-950 font-medium text-neutral-950"
                  : "border-neutral-200 font-normal text-neutral-500 hover:border-neutral-950 hover:text-neutral-950"
              }`}
            >
              {kategori}
            </button>
          );
        })}
        <Link
          href="/katalog"
          className="inline-flex items-center gap-1 rounded-md border border-neutral-950 px-3 py-1.5 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
        >
          <span>Semua ({daftarBidikan.length})</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </div>

      {/* Deretan Kartu Foto Sejajar Horizontal (Tidak Bertumpuk) */}
      <div
        ref={railRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {hasilFilter.map((item) => (
          <Link
            key={item.id}
            href={`/katalog/${item.id}`}
            className="group w-65 shrink-0 snap-start overflow-hidden rounded-lg border border-neutral-200 bg-white transition hover:border-neutral-950 sm:w-73.75"
          >
            {/* Area Foto Rasio 4:5 */}
            <div className="relative aspect-4/5 w-full overflow-hidden bg-neutral-100">
              <img
                src={item.gambar}
                alt={item.judul}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-md border border-white/40 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-neutral-950 backdrop-blur-xs">
                {item.angle}
              </span>
            </div>

            {/* Metadata Minimalis */}
            <div className="space-y-1.5 p-3.5">
              <div className="flex items-center justify-between text-[11px] text-neutral-400">
                <span>{item.kategori}</span>
                <span className="inline-flex items-center gap-1">
                  <Camera className="h-3 w-3" strokeWidth={1.75} />
                  {item.lensa}
                </span>
              </div>
              <h2 className="line-clamp-1 text-sm font-semibold text-neutral-950">
                {item.judul}
              </h2>
              <p className="line-clamp-2 text-xs font-normal leading-relaxed text-neutral-500">
                {item.ringkasan}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Kontrol Navigasi Rail (Tombol Bulat Stroke Seperti Referensi) */}
      <div className="flex items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => geserRail("kiri")}
          aria-label="Geser galeri ke kiri"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-transparent text-neutral-950 transition hover:border-neutral-950"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={() => geserRail("kanan")}
          aria-label="Geser galeri ke kanan"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-transparent text-neutral-950 transition hover:border-neutral-950"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
