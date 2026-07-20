import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { products } from '../data/catalog'

export function Collection() {
  const ref = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      const cards = gsap.utils.toArray<HTMLElement>('.col-card')
      const total = cards.length

      cards.forEach((card, i) => {
        if (i !== 0) gsap.set(card, { yPercent: 100, scale: 0.94, opacity: 0 })
        else gsap.set(card, { yPercent: 0, scale: 1, opacity: 1 })
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.col-pin-wrap',
          start: 'top top',
          end: () => `+=${window.innerHeight * (total - 1)}`,
          pin: '.col-pin-wrap',
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const label = headerRef.current?.querySelector<HTMLElement>('.col-counter')
            if (label) {
              const idx = Math.min(total, Math.floor(self.progress * total) + 1)
              label.textContent = `${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
            }
          },
        },
      })

      for (let i = 1; i < total; i++) {
        const overlay = cards[i - 1].querySelector<HTMLElement>('.col-overlay')
        tl.to(cards[i - 1], { yPercent: -40, duration: 0.6, ease: 'power2.in' }, i - 1)
        if (overlay) tl.to(overlay, { opacity: 1, duration: 0.5, ease: 'power2.in' }, i - 1)
        tl.to(cards[i], { yPercent: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }, i - 0.5)
      }
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="coleccion" className="relative bg-stone-950 text-stone-100">
      {/* Header — NO pinned */}
      <div ref={headerRef} className="mx-auto max-w-[1400px] px-6 pt-32 pb-12 md:px-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-stone-500">
              — Colección SS · 26
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight md:text-6xl">
              Cuatro piezas que{' '}
              <span className="italic text-[#c8a35a]">definen</span> tu presencia.
            </h2>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <span className="col-counter font-display text-3xl text-[#c8a35a]">01 / 04</span>
            <span className="text-[11px] uppercase tracking-[0.3em] text-stone-500">
              Scroll para avanzar
            </span>
          </div>
        </div>
      </div>

      {/* Cards container — PINNED */}
      <div className="col-pin-wrap relative h-[100svh] w-full overflow-hidden">
        {products.map((p, i) => (
          <article
            key={p.id}
            className="col-card absolute inset-0 flex items-center justify-center px-6 md:px-16"
            style={{ zIndex: i + 10 }}
          >
            <div className="col-overlay absolute inset-0 bg-stone-950/80 opacity-0 pointer-events-none" style={{ zIndex: 1 }} />
            <div className="grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className="col-card-info md:col-span-4 md:col-start-2">
                <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#c8a35a]">
                  /0{i + 1}
                  {p.tag && (
                    <span className="rounded-full border border-[#c8a35a]/40 px-2 py-0.5">
                      {p.tag}
                    </span>
                  )}
                </span>
                <h3 className="mt-5 font-display text-5xl leading-[0.95] tracking-tight md:text-6xl">
                  {p.name}
                </h3>
                <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-stone-300 md:text-base">
                  Construido en horma {p.category.toLowerCase()} con cuero full
                  grain curtido en Lima. Planta de cuero apilado y badana
                  natural para una transpiración real.
                </p>
                <dl className="mt-6 flex items-center gap-8">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-stone-500">
                      Precio
                    </dt>
                    <dd className="mt-1 font-display text-2xl md:text-3xl">
                      {p.currency} {p.price}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-stone-500">
                      Construcción
                    </dt>
                    <dd className="mt-1 font-display text-xl text-[#e6c47a] md:text-2xl">
                      Goodyear
                    </dd>
                  </div>
                </dl>
                <a
                  href="#contacto"
                  data-cursor="hover"
                  className="mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-[#c8a35a]/50 px-6 py-3 text-sm uppercase tracking-[0.18em] text-[#e6c47a] transition hover:bg-[#c8a35a] hover:text-stone-950"
                >
                  Reservar mi par ↗
                </a>
              </div>

              <div className="md:col-span-5 md:col-start-8">
                <div className="relative mx-auto max-w-[420px] aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-stone-950/60 via-transparent to-transparent" />
                  <span
                    aria-hidden
                    className="absolute right-4 top-4 h-8 w-8 rounded-full border border-white/20"
                    style={{ backgroundColor: p.swatch }}
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[10px] uppercase tracking-[0.2em] text-stone-200">
                    <span>Cuero</span>
                    <span>Bills · {p.id.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
