import { useEffect, useRef, useState, type FormEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', style: 'Oxford', notes: '' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      gsap.from('.ct-field', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.ct-form', start: 'top 80%' },
      })
      gsap.from('.ct-cta', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.ct-cta', start: 'top 90%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <section
      id="contacto"
      ref={ref}
      className="relative overflow-hidden bg-stone-950 py-32 text-stone-100"
    >
      <div
        aria-hidden
        className="absolute -top-20 right-0 h-[400px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(200,163,90,0.5), transparent 60%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-stone-500">
            — Agenda personalizada
          </p>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Reserva una{' '}
            <span className="italic text-[#c8a35a]">prueba</span> con{' '}
            <span className="italic text-[#c8a35a]">nuestro maestro</span>.
          </h2>
          <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-stone-300">
            Cuarenta minutos en el taller. Tomamos las medidas, hablamos sobre
            la horma y elegimos juntos el cuero. La prueba no tiene costo y se
            agenda en menos de 72 horas.
          </p>

          <ul className="mt-10 space-y-4 text-sm text-stone-300">
            <li className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#c8a35a]/40 text-[#e6c47a]">⌖</span>
              <span>Jr. Cajamarca 240, Cercado de Lima</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#c8a35a]/40 text-[#e6c47a]">✉</span>
              <span>hola@billsp.com</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#c8a35a]/40 text-[#e6c47a]">☎</span>
              <span>+51 987 412 880</span>
            </li>
          </ul>

          <div className="ct-cta mt-12 inline-flex items-center gap-2 rounded-full border border-white/10 bg-stone-900/60 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-stone-400">
            <span className="grid h-2 w-2 place-items-center">
              <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400/70" />
            </span>
            Taller abierto ahora
          </div>
        </div>

        <form
          className="ct-form md:col-span-6 rounded-3xl border border-white/10 bg-stone-900/50 p-6 backdrop-blur md:p-10"
          onSubmit={onSubmit}
        >
          <div className="ct-field mb-6">
            <label htmlFor="name" className="block text-[11px] uppercase tracking-[0.2em] text-stone-400">
              Nombre completo
            </label>
            <input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ej. Mateo Arispe"
              className="mt-2 w-full border-b border-stone-700 bg-transparent py-3 text-lg text-stone-100 placeholder:text-stone-600 focus:border-[#c8a35a] focus:outline-none"
            />
          </div>

          <div className="ct-field mb-6">
            <label htmlFor="email" className="block text-[11px] uppercase tracking-[0.2em] text-stone-400">
              Email
            </label>
            <input
              id="email"
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="tu@correo.com"
              className="mt-2 w-full border-b border-stone-700 bg-transparent py-3 text-lg text-stone-100 placeholder:text-stone-600 focus:border-[#c8a35a] focus:outline-none"
            />
          </div>

          <div className="ct-field mb-6">
            <label htmlFor="style" className="block text-[11px] uppercase tracking-[0.2em] text-stone-400">
              Silueta de interés
            </label>
            <select
              id="style"
              value={form.style}
              onChange={(e) => setForm({ ...form, style: e.target.value })}
              className="mt-2 w-full appearance-none border-b border-stone-700 bg-transparent py-3 text-lg text-stone-100 focus:border-[#c8a35a] focus:outline-none"
            >
              {['Oxford', 'Derby', 'Loafer', 'Boot', 'Monk Strap', 'Mocasín'].map((s) => (
                <option key={s} className="bg-stone-900 text-stone-100">
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="ct-field mb-10">
            <label htmlFor="notes" className="block text-[11px] uppercase tracking-[0.2em] text-stone-400">
              Cuéntanos tu visión
            </label>
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Color, ocasión, historia del par…"
              className="mt-2 w-full border-b border-stone-700 bg-transparent py-3 text-lg text-stone-100 placeholder:text-stone-600 focus:border-[#c8a35a] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            data-cursor="hover"
            className="ct-field group w-full overflow-hidden rounded-full bg-[#e6c47a] px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-stone-950 transition hover:bg-white"
          >
            <span className="block transition-transform duration-300 group-hover:-translate-y-12">
              {sent ? '✓ Recibido · Te contactamos' : 'Solicitar mi hora'}
            </span>
            <span className="block translate-y-3 transition-transform duration-300 group-hover:-translate-y-7">
              {sent ? '✓ Recibido · Te contactamos' : 'Solicitar mi hora'}
            </span>
          </button>

          <p className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-stone-500">
            Sin spam · Sólo 12 reservas por mes
          </p>
        </form>
      </div>
    </section>
  )
}
