/** @format */

// app/film/page.js
import { daftarFilm } from "@/data/film";
import FilterFilm from "@/components/FilterFilm";

export default function KatalogFilmPage() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Katalog Film Avengers &amp; MCU
      </h1>
      <p className="text-sm text-zinc-300">
        Pilih fase di bawah untuk menyaring koleksi film, lalu klik{" "}
        <span className="font-semibold text-white">Lihat Detail</span> untuk
        melihat sinopsis lengkap dan menambah ke watchlist.
      </p>
      <FilterFilm daftarFilm={daftarFilm} />
    </div>
  );
}
