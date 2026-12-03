// app/not-found.js
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center px-4 py-12 sm:px-8">
      <div className="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-8 text-center">
        <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase">
          Error 404
        </p>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-neutral-950">
          Referensi Bidikan Tidak Ditemukan
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
          Alamat halaman tidak tersedia atau ide bidikan yang kamu cari telah
          dipindahkan dari direktori.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 px-4 py-2 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Kembali ke Katalog Angle</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
