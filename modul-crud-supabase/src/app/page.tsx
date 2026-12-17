/** @format */

import { createNote, deleteNote, getNotes, updateNote } from "./actions";

export default async function HomePage() {
  const notes = await getNotes();

  return (
    <main className="mx-auto max-w-xl space-y-6 p-6">
      <h1 className="text-xl font-bold">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      {/* FORMULIR CREATE */}
      <form action={createNote} className="space-y-3 rounded border p-4">
        <h2 className="text-sm font-semibold">Tambah Catatan Baru</h2>
        <input
          name="title"
          placeholder="Judul catatan..."
          required
          className="w-full rounded border p-2 text-sm"
        />
        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full rounded border p-2 text-sm"
        />
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-sm text-white">
          Simpan Catatan
        </button>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold">
          Daftar Catatan Tersimpan ({notes.length})
        </h2>

        {notes.length === 0 ?
          <p className="text-sm text-gray-500">
            Belum ada catatan di database.
          </p>
        : notes.map((note) => (
            <div key={note.id} className="space-y-2 rounded border p-4">
              {/* FORMULIR UPDATE */}
              <form action={updateNote} className="space-y-2">
                <input type="hidden" name="id" value={note.id} />
                <input
                  name="title"
                  defaultValue={note.title}
                  className="w-full border-b pb-1 text-sm font-semibold"
                />
                <textarea
                  name="content"
                  defaultValue={note.content}
                  className="w-full rounded border p-2 text-sm"
                />
                <button
                  type="submit"
                  className="rounded bg-blue-600 px-3 py-1 text-xs text-white">
                  Simpan Perubahan
                </button>
              </form>

              {/* FORMULIR DELETE */}
              <form action={deleteNote}>
                <input type="hidden" name="id" value={note.id} />
                <button
                  type="submit"
                  className="text-xs text-red-600 underline">
                  Hapus Catatan
                </button>
              </form>
            </div>
          ))
        }
      </section>
    </main>
  );
}
