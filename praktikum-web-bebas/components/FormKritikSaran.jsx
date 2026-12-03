/** @format */

// components/FormKritikSaran.jsx
"use client";

import { useState } from "react";

export default function FormKritikSaran() {
  const [email, setEmail] = useState("");
  const [instagram, setInstagram] = useState("");
  const [catatanKritik, setCatatanKritik] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");
  const [daftarMasukan, setDaftarMasukan] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    const igBersih =
      instagram.trim().startsWith("@") ?
        instagram.trim()
      : `@${instagram.trim()}`;

    const masukanBaru = {
      id: Date.now(),
      email: email.trim(),
      instagram: igBersih,
      catatanKritik: catatanKritik.trim(),
      waktu: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setDaftarMasukan((prev) => [masukanBaru, ...prev]);
    setPesanSukses(
      `Terima kasih! Kritik dan saran dari ${masukanBaru.email} (${masukanBaru.instagram}) telah tercatat.`,
    );

    setEmail("");
    setInstagram("");
    setCatatanKritik("");
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 sm:p-8">
      <span className="inline-block rounded bg-red-600/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
        Kritik &amp; Saran
      </span>
      <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
        Kirim Kritik &amp; Saran untuk MarvelVerse
      </h2>
      <p className="mt-1.5 text-sm text-zinc-300">
        Cantumkan alamat email, username Instagram, serta catatan kritik atau
        saran Anda terkait katalog film, poster, maupun tampilan website.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-zinc-200">
              Email Anda <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-red-500"
            />
          </div>

          <div>
            <label
              htmlFor="instagram"
              className="block text-sm font-semibold text-zinc-200">
              Instagram Anda <span className="text-red-500">*</span>
            </label>
            <input
              id="instagram"
              name="instagram"
              type="text"
              required
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="@username_anda"
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-red-500"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="catatanKritik"
            className="block text-sm font-semibold text-zinc-200">
            Catatan Kritik &amp; Saran <span className="text-red-500">*</span>
          </label>
          <textarea
            id="catatanKritik"
            name="catatanKritik"
            rows={4}
            required
            value={catatanKritik}
            onChange={(e) => setCatatanKritik(e.target.value)}
            placeholder="Tuliskan kritik, saran penambahan film Marvel, atau masukan tampilan di sini..."
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-red-500"
          />
        </div>

        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500">
          Kirim Kritik &amp; Saran
        </button>
      </form>

      {pesanSukses && (
        <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          {pesanSukses}
        </div>
      )}

      {daftarMasukan.length > 0 && (
        <div className="mt-6 space-y-3 border-t border-zinc-800 pt-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
            Kritik &amp; Saran Terkirim ({daftarMasukan.length})
          </h3>
          <div className="space-y-3">
            {daftarMasukan.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">
                      {item.email}
                    </span>
                    <span className="rounded bg-red-600/20 px-2 py-0.5 font-semibold text-red-400">
                      {item.instagram}
                    </span>
                  </div>
                  <span className="text-zinc-500">Pukul {item.waktu}</span>
                </div>
                <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                  {item.catatanKritik}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
