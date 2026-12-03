/** @format */

// app/film/layout.js
export default function FilmLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black">
        <img
          src="https://image.tmdb.org/t/p/original/rFb42VKGwFKw8yqqlPMHKHYSI6q.jpg"
          alt="Avengers Doomsday"
          className="max-h-[420px] w-full object-cover object-center"
        />
      </div>
      {children}
    </section>
  );
}
