import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { processSteps } from '../data/catalog'

export function Process() {
  const ref = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      )

      gsap.utils.toArray<HTMLElement>('.proc-card').forEach((el) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="proceso"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-stone-100 via-stone-50 to-stone-50 py-32 text-stone-900"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.3em] text-stone-500 md:flex-row md:items-end md:justify-between">
          <span>— El proceso</span>
          <span>03 / 14 pasos artesanales</span>
        </div>

        <h2 className="mt-8 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
          Cuatro momentos.{' '}
          <span className="italic text-[#e63946]">Seis</span> días. Un
          solo{' '}
          <span className="italic text-[#e63946]">par</span>.
        </h2>

        <div className="relative mt-20">
          <div className="pointer-events-none absolute left-[28px] top-0 hidden h-full w-px bg-stone-200 md:block" />
          <div
            ref={lineRef}
            className="pointer-events-none absolute left-[28px] top-0 hidden h-full w-px origin-top bg-gradient-to-b from-[#e63946] via-[#a4161a] to-transparent md:block"
            style={{ transform: 'scaleY(0)' }}
          />

          <ol className="space-y-12">
            {processSteps.map((p) => (
              <li key={p.n} className="proc-card grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-10">
                <div className="flex items-center gap-6 md:col-span-3">
                  <div className="relative grid h-14 w-14 place-items-center rounded-full border border-[#e63946]/40 bg-white shadow-sm">
                    <span className="absolute inset-0 rounded-full pulse-gold" />
                    <span className="relative font-display text-xl text-[#e63946]">
                      {p.n}
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-stone-500 md:hidden">
                    Paso {p.n}
                  </span>
                </div>
                <div className="md:col-span-9 md:pl-4">
                  <h3 className="font-display text-3xl leading-tight text-stone-900 md:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-pretty text-stone-600">
                    {p.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-24 flex flex-col items-start gap-6 rounded-3xl border border-[#e63946]/30 bg-white p-10 shadow-md md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#e63946]">— Prueba de fuego</p>
            <h4 className="mt-2 font-display text-3xl text-stone-900 md:text-4xl">
              Pruebas de encendido, costura y horma antes de salir.
            </h4>
          </div>
          <a
            href="https://wa.me/51946395115?text=Hola%20BILLS%2C%20quiero%20m%C3%A1s%20info%20sobre%20sus%20pruebas%20de%20calidad"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="rounded-full border border-[#e63946]/50 px-6 py-3 text-sm uppercase tracking-[0.18em] text-[#e63946] transition hover:bg-[#e63946] hover:text-white"
          >
            Preguntar por WhatsApp ↗
          </a>
        </div>
      </div>
    </section>
  )
}
