// app/katalog/layout.js
import { Info } from "lucide-react";

export default function KatalogLayout({ children }) {
  return (
    <div className="w-full px-4 py-8 sm:px-8 lg:px-12">
      {/* Banner Nested Layout bergaya minimalist stroke */}
      <div className="mb-8 flex flex-col justify-between gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5 sm:items-center">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-neutral-950 sm:mt-0"
            strokeWidth={1.75}
          />
          <p className="text-xs text-neutral-600">
            <span className="font-medium text-neutral-950">
              Catatan Lapangan:
            </span>{" "}
            Kombinasikan minimal 1 sudut lebar (24–35mm) dan 2 sudut detail
            (50–85mm) pada setiap sesi acara.
          </p>
        </div>
        <span className="text-[11px] text-neutral-400">
          Direktori Katalog &amp; Detail
        </span>
      </div>

      {children}
    </div>
  );
}
