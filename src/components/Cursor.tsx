import { useEffect, useRef, useState } from 'react'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY

    const reveal = () => {
      if (hidden) {
        setHidden(false)
        dot.style.opacity = '1'
        ring.style.opacity = '1'
      }
    }
    const hide = () => {
      setHidden(true)
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      reveal()
    }

    const onLeave = () => hide()
    const onEnter = () => reveal()

    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const hit = t.closest('a, button, [data-cursor="hover"], input, select, textarea')
      if (hit) ring.classList.add('is-hover')
      else ring.classList.remove('is-hover')
    }

    let rafId = 0
    const tick = () => {
      ringX += (mouseX - ringX) * 0.35
      ringY += (mouseY - ringY) * 0.35
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('mouseenter', onEnter)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(rafId)
    }
  }, [hidden])

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-2 w-2 rounded-full bg-[#e6c47a] shadow-[0_0_8px_rgba(230,196,122,0.6)] md:block"
        style={{ opacity: 0, willChange: 'transform' }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[119] hidden h-12 w-12 md:block"
        style={{
          opacity: 0,
          willChange: 'transform',
          transition: 'width 200ms ease, height 200ms ease, opacity 200ms ease',
        }}
      >
        <span
          className="absolute inset-0 rounded-full border border-[#c8a35a]/70 [.is-hover_&]:h-20 [.is-hover_&]:w-20 [.is-hover_&]:border-[#e6c47a] [.is-hover_&]:bg-[#c8a35a]/[0.08] [.is-down_&]:scale-75"
          style={{
            transition: 'inset 200ms ease, background-color 200ms ease, border-color 200ms ease, transform 200ms ease',
          }}
        />
        <span
          className="absolute inset-0 grid place-items-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#e6c47a] opacity-0 [.is-hover_&]:opacity-100"
          style={{ transition: 'opacity 200ms ease' }}
        >
          Ver
        </span>
      </div>
    </>
  )
}
