import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const items = [
  { word: 'Cuero', strong: 'vacuno 100%', sub: 'Curtido en Perú' },
  { word: 'Costura', strong: 'Goodyear', sub: 'Garantía 5 años' },
  { word: 'Horma', strong: 'ergonómica', sub: 'Última inglesa' },
  { word: 'Acabado', strong: 'a mano', sub: 'Ceras y aceites naturales' },
  { word: 'Edición', strong: 'limitada', sub: 'Sólo por encargo' },
]

export function Manifesto() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      const el = ref.current
      if (!el) return

      gsap.utils.toArray<HTMLElement>('.manifesto-line').forEach((line) => {
        gsap.from(line, {
          yPercent: 20,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: line,
            start: 'top 90%',
            end: 'top 60%',
            scrub: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>('.marquee-track').forEach((track) => {
        gsap.to(track, {
          xPercent: -50,
          ease: 'none',
          duration: 22,
          repeat: -1,
        })
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="manifesto"
      className="relative overflow-hidden bg-stone-950 py-32 text-stone-100"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.3em] text-stone-500 md:flex-row md:items-end md:justify-between">
          <span className="manifesto-line">— Manifesto</span>
          <span className="manifesto-line">01 / Manifiesto</span>
        </div>

        <h2 className="manifesto-line mt-10 max-w-5xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
          No compramos moda. <span className="italic text-[#c8a35a]">Curtimos</span>{' '}
          una tradición que merece durar{' '}
          <span className="text-stroke">generaciones</span>.
        </h2>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <p className="manifesto-line md:col-span-5 text-pretty text-lg leading-relaxed text-stone-300">
            Bills Peru nace en el taller de un maestro zapatero en el Cercado de
            Lima. Treinta años después, ese mismo taller sigue cortando a mano,
            uno por uno, cada patrón. La modernidad, para nosotros, no es
            velocidad: es precisión en cada costura.
          </p>

          <ul className="md:col-span-7 md:pl-12 divide-y divide-stone-800 border-y border-stone-800">
            {items.map((it, i) => (
              <li
                key={i}
                className="manifesto-line flex items-baseline justify-between gap-6 py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="w-6 text-xs text-stone-500">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl text-stone-100 md:text-3xl">
                    {it.word}
                  </span>
                  <span className="text-sm uppercase tracking-[0.2em] text-[#e6c47a] md:text-base">
                    {it.strong}
                  </span>
                </span>
                <span className="hidden text-right text-xs uppercase tracking-[0.18em] text-stone-500 sm:block">
                  {it.sub}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-28 grid-lines border-y border-stone-800 py-10 mask-fade-b">
        <div className="flex whitespace-nowrap">
          <div className="marquee-track flex items-center gap-12 pr-12 font-display text-[8vw] leading-none tracking-tight text-stone-700">
            {Array.from({ length: 2 }).map((_, j) => (
              <span key={j} className="flex items-center gap-12">
                <span>Cuero con memoria</span>
                <span className="text-[#c8a35a]">✦</span>
                <span className="italic">Hecho a la medida</span>
                <span className="text-[#c8a35a]">✦</span>
                <span>Garantía Goodyear</span>
                <span className="text-[#c8a35a]">✦</span>
                <span>Lima · Perú</span>
                <span className="text-[#c8a35a]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
