import { useEffect, useRef, useState, type FormEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { channel, categories } from '../data/catalog'

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    line: 'Urbanas',
    notes: '',
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh()
      gsap.fromTo(
        '.ct-field',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.ct-form',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
      gsap.fromTo(
        '.ct-cta',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: '.ct-cta', start: 'top 95%', toggleActions: 'play none none none' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const txt =
      `Hola BILLS Perú, soy ${form.name}.\n` +
      `Teléfono: ${form.phone}\n` +
      `Ciudad: ${form.city}\n` +
      `Me interesa la línea: ${form.line}\n` +
      `Detalle: ${form.notes || '—'}\n` +
      `Les escribo desde su sitio web.`
    const url = `https://wa.me/${channel.whatsappE164}?text=${encodeURIComponent(txt)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <section
      id="contacto"
      ref={ref}
      className="relative overflow-hidden bg-stone-50 py-32 text-stone-900"
    >
      <div
        aria-hidden
        className="absolute -top-20 right-0 h-[400px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(230,57,70,0.4), transparent 60%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-stone-500">
            — Pedido directo de fábrica
          </p>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
          Pide tus BillS por{' '}
            <span className="italic text-[#e63946]">WhatsApp</span> o
            solicita{' '}
            <span className="italic text-[#e63946]">mayorista</span>.
          </h2>
          <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-stone-600">
            Vendemos al por menor y al por mayor. Somos fabricantes:
            precios directos de Arequipa a tu puerta en todo el Perú.
            Si eres tienda de provincia o quieres ser distribuidor BILLS,
            tenemos condiciones especiales para ti.
          </p>

          <ul className="mt-10 space-y-4 text-sm text-stone-700">
            <li className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#e63946]/40 text-[#e63946]">⌖</span>
              <span>{channel.sede}</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#e63946]/40 text-[#e63946]">✉</span>
              <a
                href={`https://wa.me/${channel.whatsappE164}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="hover:text-[#e63946]"
              >
                WhatsApp {channel.whatsapp}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[#e63946]/40 text-[#e63946]">✈</span>
              <span>Envíos a todo el Perú · Contraentrega disponible</span>
            </li>
          </ul>

          <div className="ct-cta mt-12 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-stone-600 shadow-sm">
            <span className="grid h-2 w-2 place-items-center">
              <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400/70" />
            </span>
            Fábrica abierta hoy · Cerro Colorado
          </div>

          <a
            href={`https://wa.me/${channel.whatsappE164}?text=${encodeURIComponent('Hola BILLS, quiero catálogo mayorista')}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="mt-6 inline-flex items-center gap-3 rounded-full border-2 border-[#e63946] bg-white px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#e63946] transition hover:bg-[#e63946] hover:text-white"
          >
            <span aria-hidden>🤝</span> Quiero ser Partner de BILLS
          </a>
        </div>

        <form
          className="ct-form md:col-span-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:p-10"
          onSubmit={onSubmit}
        >
          <div className="ct-field mb-6">
            <label htmlFor="name" className="block text-[11px] uppercase tracking-[0.2em] text-stone-500">
              Nombre completo
            </label>
            <input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ej. Mateo Cervantes"
              className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-lg text-stone-900 placeholder:text-stone-400 focus:border-[#e63946] focus:outline-none"
            />
          </div>

          <div className="ct-field mb-6">
            <label htmlFor="phone" className="block text-[11px] uppercase tracking-[0.2em] text-stone-500">
              Celular / WhatsApp
            </label>
            <input
              id="phone"
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+51 9 ___ ___ ___"
              className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-lg text-stone-900 placeholder:text-stone-400 focus:border-[#e63946] focus:outline-none"
            />
          </div>

          <div className="ct-field mb-6">
            <label htmlFor="city" className="block text-[11px] uppercase tracking-[0.2em] text-stone-500">
              Ciudad de envío
            </label>
            <input
              id="city"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Ej. Cusco"
              className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-lg text-stone-900 placeholder:text-stone-400 focus:border-[#e63946] focus:outline-none"
            />
          </div>

          <div className="ct-field mb-6">
            <label htmlFor="line" className="block text-[11px] uppercase tracking-[0.2em] text-stone-500">
              Línea que te interesa
            </label>
            <select
              id="line"
              value={form.line}
              onChange={(e) => setForm({ ...form, line: e.target.value })}
              className="mt-2 w-full appearance-none border-b border-stone-300 bg-transparent py-3 text-lg text-stone-900 focus:border-[#e63946] focus:outline-none"
            >
              {categories.map((c) => (
                <option key={c.slug} className="bg-white text-stone-900">
                  {c.title} — {c.subtitle}
                </option>
              ))}
            </select>
          </div>

          <div className="ct-field mb-10">
            <label htmlFor="notes" className="block text-[11px] uppercase tracking-[0.2em] text-stone-500">
              Talla, color o consulta
            </label>
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Talla 42, color habano, ¿hacen contraentrega en provincia?"
              className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-lg text-stone-900 placeholder:text-stone-400 focus:border-[#e63946] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            data-cursor="hover"
            className="ct-field group relative flex w-full items-center justify-center overflow-hidden rounded-full bg-[#25D366] px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-white shadow-md shadow-emerald-500/20 transition hover:bg-[#1da851] hover:shadow-emerald-500/40"
          >
            <span className="flex items-center gap-2">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.6 5.357l.241.383-1.078 3.94 4.042-.452-.317.073z" />
              </svg>
              <span>{sent ? '✓ Abriendo WhatsApp…' : 'Enviar pedido por WhatsApp'}</span>
            </span>
          </button>

          <p className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-stone-500">
            Te respondemos en horario de fábrica Arequipa
          </p>
        </form>
      </div>
    </section>
  )
}
