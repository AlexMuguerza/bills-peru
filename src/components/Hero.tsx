import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import heroImg from '../assets/hero/duck-habano-cerato.png'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const grainRef = useRef<HTMLDivElement>(null)
  const ornamentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = titleRef.current?.querySelectorAll<HTMLElement>('.word')
      if (!words || words.length === 0) return

      const cleanups: Array<() => void> = []
      words.forEach((w) => {
        const parent = w.parentElement
        if (parent) parent.style.overflow = 'hidden'
        cleanups.push(() => {
          if (parent) parent.style.overflow = ''
        })
      })

      const wordArray = Array.from(words)

      gsap.set(wordArray, { yPercent: 110 })

      const tl = gsap.timeline({ delay: 0.2 })

      tl.from('.hero-eyebrow', { y: 30, opacity: 0, duration: 1, ease: 'expo.out' })
        .to(
          wordArray,
          {
            yPercent: 0,
            duration: 1.4,
            ease: 'expo.out',
            stagger: 0.12,
            clearProps: 'transform',
          },
          '-=0.6'
        )
        .from('.hero-sub', { y: 24, opacity: 0, duration: 1, ease: 'expo.out' }, '-=1')
        .from('.hero-cta', { y: 24, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, '-=0.8')
        .from(
          '.hero-meta > *',
          { y: 18, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.06 },
          '-=0.6'
        )
        .from(
          '.hero-image-wrap',
          { y: 60, opacity: 0, duration: 1.6, ease: 'expo.out' },
          '-=1.4'
        )

      if (imgRef.current) {
        gsap.to(imgRef.current, {
          yPercent: 20,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      gsap.to('.hero-bg-grain', {
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom 50%',
          scrub: true,
        },
      })

      gsap.to('.hero-eyebrow-line', {
        scaleX: 1,
        duration: 1.2,
        ease: 'expo.out',
        delay: 0.2,
      })

      return () => {
        cleanups.forEach((fn) => fn())
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const title1 = ['Calzado', '100%']
  const title2 = ['cuero','vacuno,', 'Arequipeño.']

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-stone-50 text-stone-900"
    >
      <div
        ref={grainRef}
        className="hero-bg-grain pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(230,57,70,0.4), transparent 45%), radial-gradient(circle at 80% 70%, rgba(164,22,26,0.35), transparent 50%)",
        }}
      />

      <div className="absolute inset-0 grid-lines opacity-60" />
      <div
        ref={ornamentRef}
        className="pointer-events-none absolute -top-32 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(230,57,70,0.18), transparent 65%)',
        }}
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-24 md:grid-cols-12 md:px-10 md:pt-28">
        <div className="md:col-span-7">
          <div className="hero-eyebrow mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-stone-500">
            <span className="hero-eyebrow-line block h-px w-16 origin-left scale-x-0 bg-[#e63946]" />
            <span>Fabricantes en Arequipa · Desde 2014</span>
          </div>

          <h1
            ref={titleRef}
            className="font-display text-[11vw] font-light leading-[0.95] tracking-tight md:text-[6.5vw]"
          >
            <span className="block overflow-hidden">
              {title1.map((w, i) => (
                <span key={i} className="mr-3 inline-block">
                  <span className="word inline-block">{w}</span>
                </span>
              ))}
            </span>
            <span className="block overflow-hidden text-stroke">
              <span className="text-gold-gradient">
                {title2.map((w, i) => (
                  <span key={i} className="mr-3 inline-block">
                    <span className="word inline-block italic">{w}</span>
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <p className="hero-sub mt-7 max-w-md text-pretty text-sm leading-relaxed text-stone-600 md:text-base">
            Fabricantes directos de calzado de cuero 100% vacuno genuino.
            No revendemos — construimos cada par a mano en seis días, con
            la durabilidad de un zapato que se hereda, no que se pela.
          </p>

          <div className="hero-cta mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#coleccion"
              data-cursor="hover"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#e63946] px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#a4161a]"
            >
              <span className="relative z-10">Explorar colección</span>
              <span aria-hidden className="relative z-10 transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#proceso"
              data-cursor="hover"
              className="inline-flex items-center gap-3 rounded-full border border-stone-300 px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-stone-700 transition hover:border-[#e63946] hover:text-[#e63946]"
            >
              ▷ Cómo lo hacemos
            </a>
          </div>

          <dl className="hero-meta mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-stone-200 pt-6 text-left">
            {[
              { d: '100%', l: 'Cuero vacuno' },
              { d: '6 días', l: 'Por par' },
              { d: 'Perú', l: 'Envíos nacionales' },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-3xl text-stone-900">{s.d}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.18em] text-stone-500">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative md:col-span-5">
          <div className="hero-image-wrap relative aspect-[4/5] overflow-hidden rounded-[28px] border border-stone-200 shadow-[0_30px_80px_-20px_rgba(164,22,26,0.25)]">
            <div className="absolute inset-0">
              <img
                ref={imgRef}
                src={heroImg}
                alt="Bota Ibérica 100% cuero vacuno BILLS Perú"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />

            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-stone-200 bg-white/85 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-stone-700 backdrop-blur shadow-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e63946]" />
              Hecho a mano en Arequipa
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-xs text-stone-800">
              <div>
                <p className="font-display text-lg">Duck Habano Cerato</p>
                <p className="text-stone-400">Cuero vacuno · Línea insignia</p>
              </div>
              <p className="font-medium text-[#e63946]">S/ 149</p>
            </div>
          </div>

          <div className="absolute -right-6 -bottom-8 float-slow hidden rounded-2xl border border-stone-200 bg-white/85 px-5 py-4 backdrop-blur-md shadow-lg md:block">
            <p className="font-display text-3xl">+X prueba</p>
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
              Resistente al fuego
            </p>
          </div>

          <div
            aria-hidden
            className="absolute -z-10 -right-10 -top-10 h-40 w-40 rounded-full border border-[#e63946]/40"
          />
        </div>
      </div>

      <a
        href="#manifesto"
        data-cursor="hover"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-stone-500 md:flex"
      >
        <span className="caret">Scroll</span>
        <span className="block h-12 w-px bg-gradient-to-b from-[#e63946] to-transparent" />
      </a>
    </section>
  )
}
