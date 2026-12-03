/** @format */

// app/page.js
import Link from "next/link";
import { daftarFilm } from "@/data/film";

export default function HomePage() {
  const filmPilihan = daftarFilm.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-black to-red-950/40 p-8 text-white shadow-lg">
        <span className="inline-block rounded-full border border-red-500/40 bg-red-600/20 px-3.5 py-1 text-xs font-semibold text-red-300">
          Arsip &amp; Katalog Sinema MCU
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          Selamat Datang di Marvel<span className="text-red-500">Verse</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          Jelajahi katalog film Avengers &amp; Marvel Cinematic Universe
          berdasarkan fase, lihat poster film, cek ketersediaan koleksi, dan
          simpan judul favorit ke watchlist.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/film"
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500">
            Lihat Katalog Film
          </Link>
          <Link
            href="/tentang"
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-zinc-500 hover:bg-zinc-800">
            Profil Studio &amp; Hero
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Film Pilihan</h2>
          <Link
            href="/film"
            className="text-sm font-semibold text-red-400 hover:text-red-300 hover:underline">
            Semua Koleksi &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {filmPilihan.map((film) => (
            <Link
              key={film.id}
              href={`/film/${film.id}`}
              className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition hover:-translate-y-0.5 hover:border-red-500/60">
              <div className="aspect-[2/3] w-full overflow-hidden bg-black">
                <img
                  src={film.poster}
                  alt={`Poster ${film.judul}`}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-white group-hover:text-red-400 transition">
                  {film.judul}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  {film.sutradara} &middot; {film.tahun}
                </p>
                <span className="mt-3 inline-block rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs font-semibold text-red-400">
                  {film.fase}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
