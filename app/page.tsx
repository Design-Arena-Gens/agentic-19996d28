import Link from "next/link";

const spots = [
  {
    name: "Seoul Skyline",
    city: "Seoul",
    img: "https://images.unsplash.com/photo-1514826269767-405f8c549f42?w=1600&q=80&auto=format&fit=crop",
    desc: "Neon veins of the city beating past midnight.",
  },
  {
    name: "Gwangan Bridge",
    city: "Busan",
    img: "https://images.unsplash.com/photo-1590042204146-25e07b429c23?w=1600&q=80&auto=format&fit=crop",
    desc: "Pearlescent arcs shimmering over calm waters.",
  },
  {
    name: "Jeju Stars",
    city: "Jeju",
    img: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=1600&q=80&auto=format&fit=crop",
    desc: "Volcanic silhouettes under an ocean of constellations.",
  },
  {
    name: "Bukchon Hanok",
    city: "Seoul",
    img: "https://images.unsplash.com/photo-1562218420-f3d9d79a5a1e?w=1600&q=80&auto=format&fit=crop",
    desc: "Lantern-lit alleys whispering centuries of stories.",
  },
];

export default function Page() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-fuchsia-700/10 to-transparent"/>
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28">
          <p className="text-sm uppercase tracking-[0.35em] text-fuchsia-300/80">?? ??</p>
          <h1 className="mt-3 text-4xl sm:text-6xl font-semibold leading-tight">
            Night in Korea
          </h1>
          <p className="mt-5 max-w-2xl text-zinc-300">
            From neon-draped avenues to silent coastlines, explore Korea after dark.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link className="rounded-full bg-fuchsia-500 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-fuchsia-500/30 hover:bg-fuchsia-400 transition" href="#gallery">Explore</Link>
            <a className="text-sm text-zinc-300 hover:text-zinc-100" href="https://www.visitkorea.or.kr" target="_blank" rel="noreferrer">Visit Korea</a>
          </div>
        </div>
        <div className="pointer-events-none select-none relative h-64 sm:h-96">
          <div className="absolute -right-8 sm:right-10 top-4 w-[460px] sm:w-[680px] rotate-[-6deg] rounded-xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1514826269767-405f8c549f42?w=1800&q=80&auto=format&fit=crop" alt="Seoul night skyline" className="w-full h-full object-cover" loading="eager"/>
          </div>
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-6xl px-6 pt-6 pb-20">
        <h2 className="text-xl font-medium text-zinc-200">Featured Nights</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {spots.map((s, i) => (
            <article key={s.name} className="group overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 hover:ring-white/20 transition">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={`${s.name} in ${s.city}`} loading="lazy" className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"/>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-zinc-100">{s.name}</h3>
                  <span className="text-xs text-fuchsia-300/80">{s.city}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-300">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-white/10 p-5 bg-gradient-to-b from-white/5 to-transparent">
            <h3 className="font-semibold text-zinc-100">Late Bites</h3>
            <p className="mt-1 text-sm text-zinc-300">Tteokbokki carts, smoky barbecue, 24-hour cafes.</p>
          </div>
          <div className="rounded-xl border border-white/10 p-5 bg-gradient-to-b from-white/5 to-transparent">
            <h3 className="font-semibold text-zinc-100">City Lights</h3>
            <p className="mt-1 text-sm text-zinc-300">LED canyons, river reflections, metro pulses.</p>
          </div>
          <div className="rounded-xl border border-white/10 p-5 bg-gradient-to-b from-white/5 to-transparent">
            <h3 className="font-semibold text-zinc-100">Quiet Horizons</h3>
            <p className="mt-1 text-sm text-zinc-300">Mountain ridges and moonlit island paths.</p>
          </div>
        </div>

        <footer className="mt-16 flex items-center justify-between border-t border-white/10 pt-6 text-sm text-zinc-400">
          <span>? {new Date().getFullYear()} Night in Korea</span>
          <span>Made for the night owls</span>
        </footer>
      </section>
    </main>
  );
}
