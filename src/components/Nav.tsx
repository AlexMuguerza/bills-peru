import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

import logoImg from '../assets/logo.png'

const links = [
  { href: '#coleccion', label: 'Catálogo' },
  { href: '#categorias', label: 'Líneas' },
  { href: '#proceso', label: 'Fabricación' },
  { href: '#historias', label: 'Clientes' },
  { href: '#contacto', label: 'Pedido' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nav-anim',
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.08,
          ease: 'expo.out',
          delay: 0.4,
          clearProps: 'transform,opacity',
        }
      )
    }, navRef)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <header
        ref={navRef}
        className={[
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'py-3 backdrop-blur-xl bg-stone-50/80 border-b border-stone-200'
            : 'py-6',
        ].join(' ')}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10">
          <a href="#top" data-cursor="hover" className="nav-anim flex items-center gap-3">
            {/* <span className="grid h-8 w-8 place-items-center rounded-full border border-[#e63946]/60">
              <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
            </span> */}
            <img
              src={logoImg}
              alt="Bills.Peru"
              width={40}
              height={40}
              className='rounded-full'
            />
            <span className="font-display text-xl leading-none tracking-tight">
              Bills<span className="text-[#e63946]">.</span>Peru
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-cursor="hover"
                className="nav-anim group relative text-[13px] font-medium uppercase tracking-[0.18em] text-stone-600 transition hover:text-stone-900"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#e63946] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/51946395115?text=Hola%20BILLS%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="nav-anim hidden items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/8 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#1da851] transition hover:bg-[#25D366] hover:text-white md:inline-flex"
            >
              Pedir por WhatsApp
              <span aria-hidden>↗</span>
            </a>
            <button
              type="button"
              aria-label="Abrir menú"
              onClick={() => setOpen((v) => !v)}
              className="nav-anim grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={[
                    'absolute left-0 top-0 h-px w-full bg-white transition-transform duration-300',
                    open ? 'translate-y-1.5 rotate-45' : '',
                  ].join(' ')}
                />
                <span
                  className={[
                    'absolute left-0 bottom-0 h-px w-full bg-white transition-transform duration-300',
                    open ? '-translate-y-1 -rotate-45' : '',
                  ].join(' ')}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={[
          'fixed inset-0 z-40 grid place-items-center bg-stone-950 transition-all duration-700 md:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
      >
        <nav className="flex flex-col items-center gap-8 text-center">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${i * 60}ms` }}
              className={[
                'font-display text-4xl text-stone-100 transition-transform duration-700',
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              ].join(' ')}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}
