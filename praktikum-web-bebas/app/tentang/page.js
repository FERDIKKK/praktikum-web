/** @format */

// app/tentang/page.js
import Link from "next/link";

const daftarSuperhero = [
  {
    nama: "Iron Man",
    identitas: "Tony Stark",
    peran: "Pendiri & pelopor teknologi zirah Avengers",
    ajakan:
      "Saksikan aksi zirah ikonik dan kecerdasan taktis yang memulai era MCU.",
    gambar:
      "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg",
  },
  {
    nama: "Captain America",
    identitas: "Steve Rogers",
    peran: "Pemimpin moral & simbol keberanian tim",
    ajakan:
      "Ikuti perjalanan penuh prinsip, strategi, dan pertempuran besar lintas fase.",
    gambar:
      "https://upload.wikimedia.org/wikipedia/en/9/9e/Captain_America_The_Winter_Soldier_poster.jpg",
  },
  {
    nama: "Thor",
    identitas: "Thor Odinson",
    peran: "Dewa Petir dari Asgard",
    ajakan:
      "Nikmati pertarungan kosmik spektakuler, humor segar, dan aksi megah.",
    gambar:
      "https://upload.wikimedia.org/wikipedia/en/7/7d/Thor_Ragnarok_poster.jpg",
  },
  {
    nama: "Spider-Man",
    identitas: "Peter Parker",
    peran: "Pahlawan muda ramah lingkungan & penjelajah multiverse",
    ajakan:
      "Rasakan ketegangan, aksi akrobatik cepat, dan kejutan lintas semesta.",
    gambar:
      "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg",
  },
];

export default function TentangPage() {
  return (
    <div className="space-y-10 bg-zinc-950 text-zinc-100">
      <section className="rounded-2xl border border-zinc-800 bg-black p-6 sm:p-8">
        <span className="inline-block rounded-full border border-red-500/40 bg-red-950/50 px-3 py-1 text-xs font-semibold text-red-400">
          Profil Studio
        </span>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Tentang Marvel Studios &amp; MarvelVerse
        </h1>
        <p className="mt-3 leading-relaxed text-zinc-300">
          <strong>Marvel Studios</strong> adalah studio produksi film asal
          Amerika Serikat yang terkenal membangun{" "}
          <strong>Marvel Cinematic Universe (MCU)</strong>—sebuah jagat sinema
          terhubung yang merangkai kisah para pahlawan super dari komik Marvel
          ke layar lebar dalam berbagai <em>Phase</em> dan <em>Saga</em>.
        </p>
        <p className="mt-3 leading-relaxed text-zinc-400">
          Setiap filmnya memadukan drama karakter, aksi berskala besar, humor,
          serta benang merah cerita jangka panjang yang membuat penonton betah
          mengikuti kelanjutan kisahnya dari satu judul ke judul berikutnya.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <h2 className="font-semibold text-white">Ciri Khas Film Marvel</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-zinc-300">
              <li>Alur cerita saling terhubung antarfilm (shared universe)</li>
              <li>Perpaduan aksi heroik, konflik emosional, dan komedi</li>
              <li>
                Kejutan <em>post-credits scene</em> yang memicu antusiasme
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <h2 className="font-semibold text-white">
              Mengapa Menarik Ditonton?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Baik Anda baru ingin menonton film pahlawan super pertama kali
              maupun mengikuti pertempuran besar tim Avengers, setiap film
              menawarkan kisah seru yang mudah diikuti dan penuh momen tak
              terlupakan.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white">
              Deretan Superhero Ikonik MCU
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Kenali karakter utama di balik keseruan film-film di katalog ini.
            </p>
          </div>
          <Link
            href="/film"
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500">
            Tonton &amp; Cek Katalog Film &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {daftarSuperhero.map((hero) => (
            <div
              key={hero.nama}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition hover:border-zinc-600">
              <div>
                <div className="aspect-[2/3] w-full overflow-hidden bg-black">
                  <img
                    src={hero.gambar}
                    alt={hero.nama}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-white">
                    {hero.nama}
                  </h3>
                  <p className="text-xs font-medium text-red-400">
                    {hero.identitas}
                  </p>
                  <p className="mt-2 text-xs text-zinc-300">{hero.peran}</p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {hero.ajakan}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
