/** @format */

// app/film/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarFilm } from "@/data/film";
import TombolWatchlist from "@/components/TombolWatchlist";

export function generateStaticParams() {
  return daftarFilm.map((film) => ({ id: film.id }));
}

export default async function DetailFilmPage({ params }) {
  const { id } = await params;
  const film = daftarFilm.find((item) => item.id === id);

  if (!film) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/film"
        className="inline-block text-sm font-medium text-slate-700 hover:underline">
        &larr; Kembali ke Katalog Film
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-[240px_1fr]">
          <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-slate-100">
            <img
              src={film.poster}
              alt={`Poster ${film.judul}`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
                  {film.fase}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    film.status === "Tersedia" ?
                      "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                  }`}>
                  {film.status}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold text-slate-900">
                {film.judul}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Sutradara: {film.sutradara} &middot; Rilis {film.tahun}
              </p>

              <p className="mt-5 leading-relaxed text-slate-700">
                {film.sinopsis}
              </p>

              <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                <strong className="text-slate-800">Lokasi Arsip:</strong>{" "}
                {film.lokasiRak}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-6">
              <TombolWatchlist judulFilm={film.judul} />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
