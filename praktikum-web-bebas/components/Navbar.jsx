/** @format */

// components/Navbar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const daftarLink = [
  { href: "/", label: "Beranda" },
  { href: "/film", label: "Katalog Film" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/90 bg-black/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white">
          <span className="rounded bg-red-600 px-2 py-0.5 text-sm font-black uppercase tracking-wider text-white">
            MCU
          </span>
          <span>
            Marvel<span className="text-red-500">Verse</span>
          </span>
        </Link>

        <ul className="flex flex-wrap items-center gap-2">
          {daftarLink.map((item) => {
            const aktif =
              item.href === "/" ?
                pathname === "/"
              : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    aktif ?
                      "bg-red-600 text-white shadow-sm shadow-red-600/30"
                    : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                  }`}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
