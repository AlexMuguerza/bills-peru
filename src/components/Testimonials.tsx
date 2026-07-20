import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { testimonials } from '../data/catalog'

export function Testimonials() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      gsap.utils.toArray<HTMLElement>('.t-card').forEach((el, i) => {
        gsap.from(el, {
          y: 80,
          opacity: 0,
          rotate: i % 2 ? -2 : 2,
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
      id="historias"
      ref={ref}
      className="relative overflow-hidden bg-stone-50 py-32 text-stone-900"
    >
      <div className="absolute inset-0 grid-lines opacity-50" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.3em] text-stone-500 md:flex-row md:items-end md:justify-between">
          <span>— Historias</span>
          <span>04 / Quienes nos prefieren</span>
        </div>

        <h2 className="mt-8 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
          Lo que dicen quienes{' '}
          <span className="italic text-[#e63946]">repiten par</span>{' '}
          <span className="italic text-[#e63946]">tras par</span>.
        </h2>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <article
              key={t.name}
              className={[
                't-card group relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-8 backdrop-blur shadow-sm transition-transform duration-500 will-change-transform hover:-translate-y-2 hover:shadow-xl hover:shadow-red-500/10',
                i === 1 ? 'md:translate-y-8' : '',
              ].join(' ')}
            >
              <span className="absolute -right-6 -top-10 font-display text-[12rem] leading-none text-stone-200 transition-colors duration-500 group-hover:text-[#e63946]/20">
                ”
              </span>
              <blockquote className="relative font-display text-2xl leading-snug text-stone-900 md:text-[26px]">
                {t.quote}
              </blockquote>
              <footer className="mt-10 flex items-center justify-between border-t border-stone-200 pt-6 text-sm">
                <div>
                  <p className="text-stone-900">{t.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-500">
                    {t.role}
                  </p>
                </div>
                <span className="text-xs text-[#e63946]">★★★★★</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
