/** @format */

import {
  createWatchItem,
  deleteWatchItem,
  getWatchlist,
  toggleWatched,
  updateWatchItem,
} from "./actions";

type WatchlistItem = Awaited<ReturnType<typeof getWatchlist>>[number];

function createFallbackPoster(title: string, phase: string) {
  const safeTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .toUpperCase();
  const safePhase = phase
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#27060a" />
          <stop offset="55%" stop-color="#111115" />
          <stop offset="100%" stop-color="#09090b" />
        </linearGradient>
      </defs>
      <rect width="500" height="750" fill="url(#bg)" />
      <rect x="24" y="24" width="452" height="702" rx="16" fill="none" stroke="#ef4444" stroke-opacity="0.35" stroke-width="2" />
      <text x="250" y="260" text-anchor="middle" fill="#f87171" font-family="system-ui, sans-serif" font-size="16" font-weight="700" letter-spacing="4">
        ${safePhase}
      </text>
      <text x="250" y="340" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="28" font-weight="800">
        ${safeTitle}
      </text>
      <text x="250" y="420" text-anchor="middle" fill="#a1a1aa" font-family="system-ui, sans-serif" font-size="14">
        MCU WATCHLIST POSTER
      </text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const AVENGERS_CATALOG = [
  {
    title: "The Avengers (2012)",
    phase: "Phase 1",
    poster: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
  },
  {
    title: "Avengers: Age of Ultron (2015)",
    phase: "Phase 2",
    poster: "https://image.tmdb.org/t/p/w500/4ssDuvEDkSArWEdyBl2X5EHvYKU.jpg",
  },
  {
    title: "Captain America: Civil War (2016)",
    phase: "Phase 3",
    poster: "https://image.tmdb.org/t/p/w500/rAGiXaUfPzY7TOfaLMV3P6o4n6x.jpg",
  },
  {
    title: "Avengers: Infinity War (2018)",
    phase: "Phase 3",
    poster: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
  },
  {
    title: "Avengers: Endgame (2019)",
    phase: "Phase 3",
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
  {
    title: "Avengers: Doomsday",
    phase: "Multiverse Saga",
    poster: "/doomsday1.jpg",
  },
];

function getPosterForTitle(title: string, phase: string) {
  const matched = AVENGERS_CATALOG.find(
    (movie) => movie.title.toLowerCase() === title.toLowerCase(),
  );
  return matched ? matched.poster : createFallbackPoster(title, phase);
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolvedParams = await searchParams;
  const query = resolvedParams?.q || "";
  const items: WatchlistItem[] = await getWatchlist(query);

  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <span className="inline-block rounded bg-red-600/20 px-2.5 py-1 text-xs font-bold tracking-wider text-red-400 uppercase">
              MCU Watchlist
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
              Avengers Watchlist Manager
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Pilih poster film Avengers atau tambahkan judul manual, lalu atur
              status tontonannya.
            </p>
          </div>
        </header>

        {/* Katalog Poster Film */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Katalog Film</h2>
            <span className="text-xs text-zinc-400">
              {AVENGERS_CATALOG.length} Poster Film
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AVENGERS_CATALOG.map((movie) => (
              <form
                key={movie.title}
                action={createWatchItem}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition hover:border-red-500/70">
                <div>
                  <div className="aspect-[2/3] w-full overflow-hidden bg-zinc-900">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-4">
                    <span className="inline-block rounded bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                      {movie.phase}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-white">
                      {movie.title}
                    </h3>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <input type="hidden" name="title" value={movie.title} />
                  <input type="hidden" name="phase" value={movie.phase} />
                  <input type="hidden" name="isWatched" value="false" />
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-500">
                    + Masukkan ke Watchlist
                  </button>
                </div>
              </form>
            ))}
          </div>
        </section>

        {/* Form Tambah Manual & Pencarian */}
        <div className="grid gap-6 md:grid-cols-2">
          <form
            action={createWatchItem}
            className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-950 p-5">
            <h2 className="text-sm font-bold text-white">
              Tambah Film / Jadwal Tonton Manual
            </h2>
            <input
              name="title"
              placeholder="Contoh: Doctor Strange in the Multiverse of Madness"
              required
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
            />
            <input
              name="phase"
              placeholder="Fase / Kategori (misal: Phase 4)"
              defaultValue="Phase 4"
              required
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-500">
              Simpan
            </button>
          </form>

          <form
            method="GET"
            className="flex flex-col justify-between space-y-3 rounded-xl border border-zinc-800 bg-zinc-950 p-5">
            <div className="space-y-3">
              <h2 className="text-sm font-bold text-white">
                Cari Film di Watchlist
              </h2>
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Ketik judul atau fase (misal: Endgame, Phase 3)..."
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="rounded-lg bg-white px-5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200">
                Cari
              </button>
              {query && (
                <a
                  href="/"
                  className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800">
                  Reset
                </a>
              )}
            </div>
          </form>
        </div>

        {/* Daftar Watchlist Tersimpan */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">
              Daftar Film Tersimpan ({items.length})
            </h2>
            {query && (
              <span className="text-xs text-zinc-400">
                Hasil pencarian untuk: &ldquo;{query}&rdquo;
              </span>
            )}
          </div>

          {items.length === 0 ?
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-8 text-center text-sm text-zinc-400">
              Belum ada film yang cocok atau tersimpan di watchlist.
            </div>
          : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item: WatchlistItem) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                  <div>
                    <div className="aspect-[2/3] w-full overflow-hidden bg-zinc-900">
                      <img
                        src={getPosterForTitle(item.title, item.phase)}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="space-y-3 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            item.isWatched ?
                              "bg-emerald-950 text-emerald-400"
                            : "bg-amber-950 text-amber-400"
                          }`}>
                          {item.isWatched ? "Sudah Ditonton" : "Belum Ditonton"}
                        </span>
                        <span className="text-xs text-zinc-500">
                          #{item.id}
                        </span>
                      </div>

                      <form action={updateWatchItem} className="space-y-2">
                        <input type="hidden" name="id" value={item.id} />
                        <input
                          name="title"
                          defaultValue={item.title}
                          className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white"
                        />
                        <input
                          name="phase"
                          defaultValue={item.phase}
                          className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-200"
                        />
                        <button
                          type="submit"
                          className="w-full rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500">
                          Simpan Perubahan
                        </button>
                      </form>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-zinc-800 p-4">
                    <form action={toggleWatched} className="flex-1">
                      <input type="hidden" name="id" value={item.id} />
                      <input
                        type="hidden"
                        name="isWatched"
                        value={String(item.isWatched)}
                      />
                      <button
                        type="submit"
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800">
                        {item.isWatched ? "Belum Ditonton" : "Sudah Ditonton"}
                      </button>
                    </form>

                    <form action={deleteWatchItem}>
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        className="rounded-lg bg-red-950/80 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-900 hover:text-white">
                        Hapus
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          }
        </section>
      </div>
    </main>
  );
}
