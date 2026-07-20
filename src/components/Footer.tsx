export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-stone-800 bg-stone-950 pb-8 pt-20 text-stone-100">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[#c8a35a]/60">
                <span className="h-2 w-2 rounded-full bg-[#e6c47a]" />
              </span>
              <span className="font-display text-xl">Bills.Peru</span>
            </div>
            <p className="mt-6 max-w-sm text-pretty text-stone-400">
              Calzado de cuero 100% vacuno construido a mano en el Cercado de
              Lima desde 2014. Heredamos tradición, perfeccionamos oficio.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex max-w-md items-center gap-2 rounded-full border border-stone-700 bg-stone-900/40 p-1 pl-5 transition focus-within:border-[#c8a35a]"
            >
              <input
                type="email"
                placeholder="hola@tu-correo.com"
                className="flex-1 bg-transparent py-2 text-sm placeholder:text-stone-500 focus:outline-none"
                aria-label="Email"
              />
              <button
                type="submit"
                data-cursor="hover"
                className="rounded-full bg-[#e6c47a] px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-950 transition hover:bg-white"
              >
                Suscribir
              </button>
            </form>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500">Colección</h4>
            <ul className="mt-5 space-y-3 text-sm text-stone-300">
              {['Oxford', 'Derby', 'Loafer', 'Monk Strap', 'Boot', 'Mocasín'].map((s) => (
                <li key={s}>
                  <a href="#categorias" data-cursor="hover" className="hover:text-[#e6c47a]">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500">Compañía</h4>
            <ul className="mt-5 space-y-3 text-sm text-stone-300">
              {['Historia', 'Taller', 'Garantía', 'Prensa', 'Careers'].map((s) => (
                <li key={s}>
                  <a href="#" data-cursor="hover" className="hover:text-[#e6c47a]">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500">Síguenos</h4>
            <ul className="mt-5 flex gap-3 text-sm">
              {['IG', 'TikTok', 'YouTube'].map((s) => (
                <li key={s}>
                  <a
                    href="#"
                    data-cursor="hover"
                    className="grid h-11 w-11 place-items-center rounded-full border border-stone-700 text-xs uppercase tracking-[0.18em] text-stone-300 transition hover:border-[#c8a35a] hover:text-[#e6c47a]"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-stone-800 pt-6 text-xs uppercase tracking-[0.2em] text-stone-500 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Bills Peru · Lima, Perú.</p>
          <p>Diseñado en Lima · Construido para el mundo.</p>
        </div>

        <p className="mt-12 font-display text-[18vw] leading-none tracking-tighter text-stone-900 md:text-[12vw]">
          BILLS<span className="text-stone-700">.PERU</span>
        </p>
      </div>
    </footer>
  )
}
