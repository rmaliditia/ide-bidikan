// app/layout.js
import { Space_Grotesk } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'ide.bidikan — Referensi Angle & Shot List Dokumentasi',
  description:
    'Katalog sudut pengambilan gambar, arahan pose, dan panduan framing untuk dokumentasi kegiatan, acara, dan potret.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${spaceGrotesk.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-neutral-950">
        <Navbar />
        <main className="w-full flex-1">{children}</main>
        <footer className="mt-16 w-full border-t border-neutral-200 bg-white">
          <div className="flex w-full flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-neutral-400 sm:flex-row sm:items-center sm:px-8 lg:px-12">
            <p className="font-medium text-neutral-950">ide.bidikan</p>
            <p>Referensi Angle & Shot List Dokumentasi — Praktikum Web Modul 3</p>
          </div>
        </footer>
      </body>
    </html>
  );
}