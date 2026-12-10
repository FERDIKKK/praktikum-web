/** @format */

// app/inspirasi/page.js
import Link from "next/link";

export default async function HalamanInspirasi() {
  const res = await fetch("https://dummyjson.com/recipes?limit=6", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data dari API publik DummyJSON.");
  }

  const hasil = await res.json();
  const daftarResep = hasil.recipes || [];

  return (
    <section className="space-y-6 text-stone-900">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Inspirasi Resep Kafe (API Publik Gratis)
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Data diambil langsung di Server Component dari dummyjson.com/recipes
          </p>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm font-semibold text-stone-800 transition hover:bg-stone-100">
          &larr; Kembali ke Katalog Menu
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarResep.map((resep) => (
          <article
            key={resep.id}
            className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
              <span>{resep.cuisine}</span>
              <span>Rating: {resep.rating}</span>
            </div>
            <h2 className="mt-1.5 text-base font-bold text-stone-900">
              {resep.name}
            </h2>
            <p className="mt-2 text-xs font-medium text-stone-600">
              Persiapan: {resep.prepTimeMinutes} menit | Level:{" "}
              {resep.difficulty}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
