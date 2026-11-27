/** @format */

// app/kontak/page.js
import Link from "next/link";

const daftarPustakawan = [
  {
    nama: "Rina Marlina, S.I.P.",
    peran: "Koordinator Layanan & Sirkulasi",
    email: "rina.pustaka@bacakampus.ac.id",
    wa: "0812-3456-7801",
    ruang: "Meja Layanan Utama",
  },
  {
    nama: "Dimas Pratama, A.Md.",
    peran: "Pustakawan Referensi & Koleksi TI",
    email: "dimas.pustaka@bacakampus.ac.id",
    wa: "0812-3456-7802",
    ruang: "Area Rak Pemrograman & Sistem",
  },
];

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Kontak &amp; Layanan BacaKampus
        </h1>
        <p className="mt-2 text-slate-600">
          Hubungi pustakawan untuk bantuan pencarian referensi, pengecekan rak,
          atau konsultasi peminjaman buku.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 17.00 WIB</li>
            <li>Sabtu: 09.00 - 14.00 WIB</li>
            <li>Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Informasi Ruang Baca</h2>
          <p className="mt-2 text-sm text-slate-600">
            Jl. Dr. Setiabudi No.193, Gegerkalong, Kec. Sukasari, Kota Bandung,
            Jawa Barat 40153.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Email umum: halo@bacakampus.ac.id
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Kontak Pustakawan</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {daftarPustakawan.map((staf) => (
            <div
              key={staf.email}
              className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-900">{staf.nama}</h3>
              <p className="text-xs font-medium text-slate-500">{staf.peran}</p>
              <div className="mt-3 space-y-1 text-sm text-slate-600">
                <p>
                  <strong className="text-slate-800">Area:</strong> {staf.ruang}
                </p>
                <p>
                  <strong className="text-slate-800">Email:</strong>{" "}
                  {staf.email}
                </p>
                <p>
                  <strong className="text-slate-800">WhatsApp:</strong>{" "}
                  {staf.wa}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link
        href="/buku"
        className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">
        Lihat Katalog Buku
      </Link>
    </div>
  );
}
