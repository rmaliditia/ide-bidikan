// components/Navbar.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Aperture, ArrowUpRight, Menu, X } from 'lucide-react';

const daftarMenu = [
  { href: '/', label: 'Beranda' },
  { href: '/katalog', label: 'Katalog Angle' },
  { href: '/panduan', label: 'Panduan Framing' },
  { href: '/tentang', label: 'Tentang' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  const cekAktif = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
      <div className="flex w-full items-center justify-between px-4 py-4 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setMenuTerbuka(false)}
          className="flex items-center gap-2 text-base font-semibold tracking-tight text-neutral-950"
        >
          <Aperture className="h-4 w-4 text-neutral-950" strokeWidth={2} />
          <span>ide.bidikan</span>
        </Link>

        {/* Menu Desktop — Tanpa text box, aktif hitam pekat, lainnya abu-abu */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-7 md:flex">
          {daftarMenu.map((item) => {
            const aktif = cekAktif(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={aktif ? 'page' : undefined}
                className={`relative py-1 text-xs transition-colors ${
                  aktif
                    ? 'font-medium text-neutral-950 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-neutral-950'
                    : 'font-normal text-neutral-400 hover:text-neutral-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Tombol CTA Stroke Desktop */}
        <div className="hidden md:block">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 bg-transparent px-3.5 py-1.5 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
          >
            <span>Eksplor Shot</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          onClick={() => setMenuTerbuka((prev) => !prev)}
          aria-label={menuTerbuka ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={menuTerbuka}
          className="inline-flex items-center justify-center rounded-md border border-neutral-200 p-2 text-neutral-950 transition hover:border-neutral-950 md:hidden"
        >
          {menuTerbuka ? (
            <X className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Panel Navigasi Mobile */}
      {menuTerbuka && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Navigasi Mobile" className="flex flex-col space-y-3">
            {daftarMenu.map((item) => {
              const aktif = cekAktif(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuTerbuka(false)}
                  aria-current={aktif ? 'page' : undefined}
                  className={`flex items-center justify-between py-1.5 text-sm transition-colors ${
                    aktif
                      ? 'font-medium text-neutral-950'
                      : 'font-normal text-neutral-400 hover:text-neutral-950'
                  }`}
                >
                  <span>{item.label}</span>
                  {aktif && (
                    <span className="text-[11px] font-normal text-neutral-400">
                      Halaman aktif
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="pt-2">
              <Link
                href="/katalog"
                onClick={() => setMenuTerbuka(false)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-neutral-950 bg-transparent px-4 py-2 text-xs font-medium text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
              >
                <span>Eksplor Semua Angle</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}