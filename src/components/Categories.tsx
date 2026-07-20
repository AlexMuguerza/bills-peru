import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { categories, products } from '../data/catalog'

const categoryImages = [
  products[0].image,
  products[1].image,
  products[2].image,
  products[3].image,
  products[0].image,
  products[1].image,
]

export function Categories() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      gsap.utils.toArray<HTMLElement>('.cat').forEach((el, i) => {
        gsap.from(el, {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          delay: (i % 2) * 0.05,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        })

        const img = el.querySelector('.cat-img')
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -10 },
            {
              yPercent: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          )
        }
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="categorias"
      ref={ref}
      className="relative overflow-hidden bg-stone-950 py-24 text-stone-100"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.3em] text-stone-500 md:flex-row md:items-end md:justify-between">
          <span>— Categorías</span>
          <span>02 / El catálogo</span>
        </div>

        <h2 className="mt-8 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
          Seis siluetas,{' '}
          <span className="italic text-[#c8a35a]">una</span> forma{' '}
          <span className="italic text-[#c8a35a]">perfecta</span>.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <a
              key={c.slug}
              href="#contacto"
              data-cursor="hover"
              className={[
                'cat group relative overflow-hidden rounded-3xl border border-white/5 bg-stone-900/40 p-2 transition-transform duration-700 will-change-transform hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c8a35a]',
                i % 2 === 0 ? 'lg:translate-y-0' : 'lg:translate-y-12',
              ].join(' ')}
            >
              <div className="relative aspect-square overflow-hidden rounded-[20px]">
                <img
                  className="cat-img absolute inset-0 h-[120%] w-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
                  alt={`Zapato ${c.title}`}
                  src={categoryImages[i % categoryImages.length]}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-stone-950/40 text-[#e6c47a] backdrop-blur transition-transform group-hover:rotate-45">
                  ↗
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl">{c.title}</h3>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-stone-500">
                    /0{i + 1}
                  </span>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#c8a35a]">
                  {c.subtitle}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-stone-300">
                  {c.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  <span>Ver detalles</span>
                  <span className="h-px w-10 bg-stone-700 transition-all duration-500 group-hover:w-20 group-hover:bg-[#c8a35a]" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
