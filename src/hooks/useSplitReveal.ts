import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

type SplitTextOptions = {
  trigger?: string | Element
  start?: string
  end?: string
  scrub?: boolean | number
  stagger?: number
  y?: number
  opacity?: number
}

export function useSplitReveal(
  selector: string | Element | Element[],
  options: SplitTextOptions = {}
) {
  const elRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets =
        typeof selector === 'string'
          ? document.querySelectorAll(selector)
          : (Array.isArray(selector) ? selector : [selector])

      targets.forEach((target) => {
        if (!(target instanceof HTMLElement)) return
        const text = target.textContent ?? ''
        target.setAttribute('data-split', '')
        target.innerHTML = text
          .split('')
          .map((ch) => {
            if (ch === ' ') return `<span class="inline-block">&nbsp;</span>`
            return `<span class="inline-block will-change-transform">${ch}</span>`
          })
          .join('')

        const chars = target.querySelectorAll<HTMLSpanElement>('span > span, span')

        gsap.set(chars, { y: options.y ?? 60, opacity: 0 })

        gsap.to(chars, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          stagger: options.stagger ?? 0.02,
          scrollTrigger: {
            trigger: options.trigger ?? target,
            start: options.start ?? 'top 85%',
            end: options.end ?? 'bottom 60%',
            scrub: options.scrub ?? false,
            toggleActions: 'play none none reverse',
          },
        })
      })
    })
    return () => ctx.revert()
  }, [selector, options.trigger, options.start, options.end, options.scrub, options.stagger, options.y, options.opacity])

  return elRef
}

export function useFadeReveal(selector: string | Element, options: Partial<SplitTextOptions> = {}) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(selector).forEach((el) => {
        if (!(el instanceof HTMLElement)) return
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 88%',
            toggleActions: 'play none none reverse',
          },
        })
      })
    })
    return () => ctx.revert()
  }, [selector, options.start])
}
