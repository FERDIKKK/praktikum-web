/** @format */

// components/FilterFilm.jsx
"use client";

import { useState } from "react";
import Link from "next/link";

const FASE_LIST = ["Semua", "Phase 1", "Phase 2", "Phase 3", "Phase 4"];

export default function FilterFilm({ daftarFilm = [] }) {
  const [faseAktif, setFaseAktif] = useState("Semua");

  const filmTersaring =
    faseAktif === "Semua" ? daftarFilm : (
      daftarFilm.filter((film) => film.fase === faseAktif)
    );

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {FASE_LIST.map((fase) => {
          const aktif = faseAktif === fase;
          return (
            <button
              key={fase}
              type="button"
              onClick={() => setFaseAktif(fase)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                aktif ?
                  "bg-red-600 text-white shadow-sm shadow-red-600/30"
                : "border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
              }`}>
              {fase}
            </button>
          );
        })}
      </div>

      {filmTersaring.length === 0 ?
        <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center text-sm text-zinc-300">
          Belum ada data film pada{" "}
          <strong className="text-white">{faseAktif}</strong>.
        </div>
      : <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filmTersaring.map((film) => (
            <div
              key={film.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/90 transition duration-200 hover:-translate-y-0.5 hover:border-red-500/60 hover:shadow-lg hover:shadow-black/50">
              <div>
                <div className="aspect-[2/3] w-full overflow-hidden bg-black">
                  <img
                    src={film.poster}
                    alt={`Poster ${film.judul}`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-red-400">
                      {film.fase}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        film.status === "Tersedia" ?
                          "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                        : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                      }`}>
                      {film.status}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-white group-hover:text-red-400 transition">
                    {film.judul}
                  </h2>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {film.sutradara} ({film.tahun})
                  </p>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-300">
                    {film.sinopsis}
                  </p>
                </div>
              </div>

              <div className="mx-5 mb-5 flex items-center justify-between gap-3 border-t border-zinc-800 pt-4">
                <span className="text-xs text-zinc-400">{film.lokasiRak}</span>
                <Link
                  href={`/film/${film.id}`}
                  className="shrink-0 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500">
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  );
}
