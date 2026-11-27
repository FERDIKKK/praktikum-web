/** @format */

// components/Navbar.jsx
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-lg font-bold text-slate-900">
          BacaKampus
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-700">
          <Link href="/" className="hover:text-slate-900">
            Beranda
          </Link>
          <Link href="/buku" className="hover:text-slate-900">
            Katalog Buku
          </Link>
          <Link href="/tentang" className="hover:text-slate-900">
            Tentang
          </Link>
          <Link href="/kontak" className="hover:text-slate-900">
            Kontak
          </Link>
        </nav>
      </div>
    </header>
  );
}
