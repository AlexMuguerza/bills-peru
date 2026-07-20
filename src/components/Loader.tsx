import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function Loader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setTimeout(onDone, 100)
        },
      })

      tl.set('.ld-fill', { scaleY: 0 })
        .to('.ld-fill', { scaleY: 1, duration: 1.6, ease: 'expo.inOut' })
        .to('.ld-num', { innerText: 100, duration: 1.6, ease: 'expo.inOut', snap: { innerText: 1 } }, '<')
        .to('.ld-marquee', { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, '+=0.1')
        .to('.ld-center', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '<')
        .to('.ld-info', { opacity: 0, duration: 0.3 }, '<')
    }, ref)

    return () => ctx.revert()
  }, [onDone])

  return (
    <div ref={ref} className="fixed inset-0 z-[100] grid grid-cols-4 gap-0">
      <div className="ld-marquee relative col-span-1 overflow-hidden bg-[#e63946]">
        <div className="absolute inset-0 grid place-items-center">
          <p className="font-display text-[12vw] leading-none tracking-tighter text-white [writing-mode:vertical-rl]">
            BILLS<span className="text-white/40"> · </span>PERU
          </p>
        </div>
      </div>
      <div className="ld-center relative col-span-2 overflow-hidden bg-[#e63946]">
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom bg-stone-100"
          style={{ transform: 'scaleY(0)' }}
        />
        <div
          aria-hidden
          className="ld-fill absolute inset-0 origin-bottom bg-[#e63946]"
          style={{ transform: 'scaleY(0)' }}
        />
        <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-4">
            <p className="font-display text-7xl leading-none text-white mix-blend-difference md:text-9xl">
              <span className="ld-num">0</span>%
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/80 mix-blend-difference">
              Curtiendo tradición
            </p>
          </div>
        </div>
      </div>
      <div className="ld-marquee relative col-span-1 overflow-hidden bg-[#e63946]">
        <div className="absolute inset-0 grid place-items-center">
          <p className="font-display text-[12vw] leading-none tracking-tighter text-white/40 [writing-mode:vertical-rl]">
            GOOD · YEAR · 2026
          </p>
        </div>
      </div>

      <div className="ld-info pointer-events-none absolute inset-0 grid place-items-center">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/70">
          BILLS Perú · Arequipa
        </p>
      </div>
    </div>
  )
}
