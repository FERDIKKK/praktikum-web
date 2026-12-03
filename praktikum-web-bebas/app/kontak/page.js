/** @format */

// app/kontak/page.js
import Link from "next/link";
import FormKritikSaran from "@/components/FormKritikSaran";

const sosialMediaMarvel = [
  {
    platform: "Instagram",
    handle: "@marvel",
    deskripsi:
      "Update poster resmi, behind-the-scenes, dan pengumuman film MCU.",
    url: "https://www.instagram.com/marvel/",
    badgeClass: "bg-pink-500/15 text-pink-300 border-pink-500/30",
  },
  {
    platform: "YouTube",
    handle: "@marvel",
    deskripsi:
      "Trailer resmi, teaser film, wawancara pemeran, dan cuplikan eksklusif.",
    url: "https://www.youtube.com/@marvel",
    badgeClass: "bg-red-500/15 text-red-300 border-red-500/30",
  },
  {
    platform: "X (Twitter)",
    handle: "@MarvelStudios",
    deskripsi:
      "Berita cepat rilis film, jadwal tayang, dan informasi resmi studio.",
    url: "https://x.com/MarvelStudios",
    badgeClass: "bg-zinc-700/40 text-zinc-200 border-zinc-600",
  },
  {
    platform: "TikTok",
    handle: "@marvel",
    deskripsi:
      "Video pendek, momen ikonik karakter superhero, dan promosi film.",
    url: "https://www.tiktok.com/@marvel",
    badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  },
];

export default function KontakPage() {
  return (
    <div className="space-y-10">
      {/* Profil Lengkap Marvel Studios */}
      <section className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-black to-red-950/30 p-6 sm:p-8">
        <span className="inline-block rounded-full border border-red-500/40 bg-red-600/20 px-3.5 py-1 text-xs font-semibold text-red-300">
          Profil Lengkap Studio
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          Marvel Studios &amp; Marvel Cinematic Universe
        </h1>
        <p className="mt-3 leading-relaxed text-zinc-300">
          <strong>Marvel Studios</strong> adalah rumah produksi film yang
          mengembangkan jagat sinema{" "}
          <strong>Marvel Cinematic Universe (MCU)</strong>, menghubungkan kisah
          berbagai pahlawan super dari komik Marvel ke dalam rangkaian film
          layar lebar dan serial yang saling berkesinambungan.
        </p>
        <p className="mt-3 leading-relaxed text-zinc-400">
          Dimulai dari era awal <em>Phase 1</em> hingga saga berskala besar
          seperti <em>Infinity Saga</em> dan <em>Multiverse Saga</em>, Marvel
          Studios dikenal memadukan aksi laga, pengembangan karakter, serta alur
          cerita lintas film yang menjadi daya tarik utama penggemar di seluruh
          dunia.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
              Fokus Produksi
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              Film Layar Lebar &amp; Semesta Terhubung (MCU)
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Kisah heroik, tim Avengers, dan petualangan lintas fase.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
              Saga Utama
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              Infinity Saga &amp; Multiverse Saga
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Menghadirkan karakter ikonik seperti Iron Man, Captain America,
              Thor, dan Spider-Man.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
              Layanan Katalog
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              Filter Fase &amp; Watchlist Film
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Memudahkan pengguna mengecek daftar film, sinopsis, dan poster.
            </p>
          </div>
        </div>
      </section>

      {/* Tautan Sosial Media Resmi Marvel */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            Media Sosial Resmi Marvel &amp; MCU
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Kunjungi kanal resmi Marvel untuk melihat trailer terbaru, poster,
            dan informasi rilis film.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {sosialMediaMarvel.map((sosmed) => (
            <a
              key={sosmed.platform}
              href={sosmed.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition hover:-translate-y-0.5 hover:border-red-500/60">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${sosmed.badgeClass}`}>
                    {sosmed.platform}
                  </span>
                  <span className="text-xs font-semibold text-zinc-400 transition group-hover:text-red-400">
                    Kunjungi &rarr;
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {sosmed.handle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {sosmed.deskripsi}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Form Kritik & Saran */}
      <FormKritikSaran />

      <div>
        <Link
          href="/film"
          className="inline-block rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-800">
          Kembali ke Katalog Film
        </Link>
      </div>
    </div>
  );
}
