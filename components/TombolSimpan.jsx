// components/TombolSimpan.jsx
"use client";

import { useState } from "react";
import { Bookmark, Check } from "lucide-react";

export default function TombolSimpan({ judulBidikan }) {
  const [tersimpan, setTersimpan] = useState(false);
  const [jumlahSimpan, setJumlahSimpan] = useState(14);

  const handleToggle = () => {
    if (tersimpan) {
      setTersimpan(false);
      setJumlahSimpan((prev) => prev - 1);
    } else {
      setTersimpan(true);
      setJumlahSimpan((prev) => prev + 1);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium transition ${
          tersimpan
            ? "border-neutral-950 bg-neutral-50 text-neutral-950"
            : "border-neutral-950 bg-transparent text-neutral-950 hover:bg-neutral-950 hover:text-white"
        }`}
      >
        {tersimpan ? (
          <>
            <Check className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Tersimpan di Shot List</span>
          </>
        ) : (
          <>
            <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Simpan ke Shot List</span>
          </>
        )}
      </button>

      <span className="text-xs text-neutral-500">
        <span className="font-medium text-neutral-950">{jumlahSimpan}</span>{" "}
        fotografer menyimpan{" "}
        <span className="font-medium text-neutral-950">{judulBidikan}</span>
      </span>
    </div>
  );
}
