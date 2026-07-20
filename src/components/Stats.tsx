import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { stats } from '../data/catalog'

export function Stats() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
        const target = el.dataset.value ?? el.textContent ?? ''
        const num = parseFloat(target)
        const suffix = target.replace(String(num), '')
        const obj = { v: 0 }

        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })

        gsap.to(obj, {
          v: num,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => {
            el.textContent = Number.isInteger(num)
              ? `${Math.round(obj.v)}${suffix}`
              : `${obj.v.toFixed(1)}${suffix}`
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-stone-800 bg-stone-950 py-24 text-stone-100"
    >
      <div className="absolute inset-0 opacity-30" style={{
        background:
          'radial-gradient(ellipse at center, rgba(200,163,90,0.18), transparent 60%)',
      }} />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-10 px-6 md:grid-cols-4 md:px-10">
        {stats.map((s) => (
          <div key={s.l} className="border-l border-stone-800 pl-6 md:border-l-0 md:pl-0 md:text-center">
            <p
              className="stat-num font-display text-5xl text-[#e6c47a] md:text-6xl"
              data-value={s.v}
            >
              {s.v}
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-stone-400">
              {s.l}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
