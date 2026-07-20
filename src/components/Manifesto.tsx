import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const items = [
  { word: 'Cuero', strong: 'vacuno 100%', sub: 'Curtido por nosotros' },
  { word: 'Fabricación', strong: 'directa', sub: 'Sin revendedores' },
  { word: 'Por par', strong: '6 días', sub: 'A mano en Arequipa' },
  { word: 'Horma', strong: 'adaptable', sub: 'Se amolda al pie' },
  { word: 'Garantía', strong: 'real', sub: 'Pasa prueba de fuego' },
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
      className="relative overflow-hidden bg-stone-50 py-32 text-stone-900"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.3em] text-stone-500 md:flex-row md:items-end md:justify-between">
          <span className="manifesto-line">— Manifiesto</span>
          <span className="manifesto-line">01 / Manifiesto</span>
        </div>

        <h2 className="manifesto-line mt-10 max-w-5xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
          No revendemos. <span className="italic text-[#e63946]">Fabricamos</span>{' '}
          el zapato que no se pela, que aguanta, que se hereda.{' '}
          <span className="italic text-[#e63946]">Arequipeños</span>.
        </h2>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <p className="manifesto-line md:col-span-5 text-pretty text-lg leading-relaxed text-stone-600">
            BILLS Perú nace en Cerro Colorado, Arequipa, con una sola idea:
            que el cuero vacuno verdadero gana el uso, donde el sintético se
            quiebra. Hacemos cada par a mano, por eso no es rápido — está
            bien hecho. Y por eso puedes pisarlo niño, joven y abuelo.
          </p>

          <ul className="md:col-span-7 md:pl-12 divide-y divide-stone-200 border-y border-stone-200">
            {items.map((it, i) => (
              <li
                key={i}
                className="manifesto-line flex items-baseline justify-between gap-6 py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="w-6 text-xs text-stone-500">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl text-stone-900 md:text-3xl">
                    {it.word}
                  </span>
                  <span className="text-sm uppercase tracking-[0.2em] text-[#a4161a] md:text-base">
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

      <div className="mt-28 grid-lines border-y border-stone-200 py-10 mask-fade-b">
        <div className="flex whitespace-nowrap">
          <div className="marquee-track flex items-center gap-12 pr-12 font-display text-[8vw] leading-none tracking-tight text-stone-200">
            {Array.from({ length: 2 }).map((_, j) => (
              <span key={j} className="flex items-center gap-12">
                <span>Hecho para durar</span>
                <span className="text-[#e63946]">✦</span>
                <span className="italic">Fabricantes arequipeños</span>
                <span className="text-[#e63946]">✦</span>
                <span>Envíos a todo el Perú</span>
                <span className="text-[#e63946]">✦</span>
                <span>Cuero 100% genuino</span>
                <span className="text-[#e63946]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
