// components/KatalogExplorer.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Maximize2,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { daftarBidikan, daftarKategori, saranPencarian } from "@/data/bidikan";

export default function KatalogExplorer() {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");
  const [fokusCari, setFokusCari] = useState(false);

  const hasilBidikan = daftarBidikan.filter((item) => {
    const cocokKategori =
      kategoriAktif === "Semua" || item.kategori === kategoriAktif;

    const kueri = kataKunci.trim().toLowerCase();
    const cocokKueri =
      kueri === "" ||
      item.judul.toLowerCase().includes(kueri) ||
      item.angle.toLowerCase().includes(kueri) ||
      item.lensa.toLowerCase().includes(kueri) ||
      item.kategori.toLowerCase().includes(kueri) ||
      item.ringkasan.toLowerCase().includes(kueri);

    return cocokKategori && cocokKueri;
  });

  // Saran pencarian dinamis menyesuaikan input pengguna
  const daftarSaranTampil = saranPencarian.filter((saran) =>
    saran.toLowerCase().includes(kataKunci.trim().toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Baris Pencarian Kustom + Saran Kata Kunci */}
      <div className="relative">
        <div
          className={`flex items-center gap-2.5 rounded-lg border bg-white px-3.5 py-2.5 transition ${
            fokusCari ? "border-neutral-950" : "border-neutral-200"
          }`}
        >
          <Search
            className="h-4 w-4 shrink-0 text-neutral-400"
            strokeWidth={1.75}
          />
          <input
            type="text"
            value={kataKunci}
            onFocus={() => setFokusCari(true)}
            onBlur={() => setTimeout(() => setFokusCari(false), 150)}
            onChange={(e) => setKataKunci(e.target.value)}
            placeholder="Cari angle, focal length, atau suasana (misal: Low-Angle, 50mm, Candid)..."
            aria-label="Cari referensi bidikan"
            className="w-full bg-transparent text-xs text-neutral-950 placeholder:text-neutral-400 focus:outline-none"
          />
          {kataKunci && (
            <button
              type="button"
              onClick={() => setKataKunci("")}
              aria-label="Hapus pencarian"
              className="cursor-pointer rounded-md p-1 text-neutral-400 transition hover:text-neutral-950"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          )}
        </div>

        {/* Dropdown Saran Pencarian Kustom (Muncul saat input aktif) */}
        {fokusCari && daftarSaranTampil.length > 0 && (
          <div className="absolute top-full right-0 left-0 z-20 mt-1.5 rounded-lg border border-neutral-200 bg-white p-3 shadow-sm">
            <p className="mb-2 text-[11px] font-medium text-neutral-400">
              Saran Pencarian Cepat
            </p>
            <div className="flex flex-wrap gap-1.5">
              {daftarSaranTampil.map((saran) => (
                <button
                  key={saran}
                  type="button"
                  onMouseDown={() => setKataKunci(saran)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs text-neutral-600 transition hover:border-neutral-950 hover:text-neutral-950"
                >
                  <span>{saran}</span>
                  <ArrowUpRight
                    className="h-3 w-3 text-neutral-400"
                    strokeWidth={1.75}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Filter Kategori Horizontal */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-xs text-neutral-400">
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Kategori:</span>
          </span>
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
        </div>

        <p className="text-xs text-neutral-400">
          Menampilkan{" "}
          <span className="font-medium text-neutral-950">
            {hasilBidikan.length}
          </span>{" "}
          referensi
        </p>
      </div>

      {/* Grid Kartu Foto Sejajar */}
      {hasilBidikan.length === 0 ? (
        <div className="rounded-lg border border-neutral-200 p-10 text-center">
          <p className="text-sm font-semibold text-neutral-950">
            Referensi tidak ditemukan
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Coba gunakan kata kunci lain atau atur ulang filter kategori.
          </p>
          <button
            type="button"
            onClick={() => {
              setKategoriAktif("Semua");
              setKataKunci("");
            }}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-neutral-950 px-3.5 py-1.5 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {hasilBidikan.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-neutral-200 bg-white transition hover:border-neutral-950"
            >
              <div>
                {/* Foto Sejajar Rasio 4:5 */}
                <Link
                  href={`/katalog/${item.id}`}
                  className="relative block aspect-4/5 w-full overflow-hidden bg-neutral-100"
                >
                  <img
                    src={item.gambar}
                    alt={item.judul}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-md border border-white/40 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-neutral-950 backdrop-blur-xs">
                    {item.angle}
                  </span>
                </Link>

                {/* Konten Kartu */}
                <div className="p-4">
                  <p className="text-[11px] text-neutral-400">
                    {item.kategori}
                  </p>
                  <h2 className="mt-1 text-sm font-semibold text-neutral-950">
                    <Link href={`/katalog/${item.id}`}>{item.judul}</Link>
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                    {item.ringkasan}
                  </p>
                </div>
              </div>

              {/* Footer Kartu & Tombol Stroke */}
              <div className="flex items-center justify-between border-t border-neutral-100 px-4 py-3">
                <div className="flex items-center gap-2 text-[11px] text-neutral-500">
                  <span className="inline-flex items-center gap-1">
                    <Camera className="h-3 w-3" strokeWidth={1.75} />
                    {item.lensa}
                  </span>
                  <span>&middot;</span>
                  <span className="inline-flex items-center gap-1">
                    <Maximize2 className="h-3 w-3" strokeWidth={1.75} />
                    {item.framing.split(" ")[0]}
                  </span>
                </div>

                <Link
                  href={`/katalog/${item.id}`}
                  className="inline-flex items-center gap-1 rounded-md border border-neutral-950 px-2.5 py-1 text-[11px] font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
                >
                  <span>Detail</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
