import { channel, categories } from '../data/catalog'
import logoImg from '../assets/logo.png'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-stone-200 bg-stone-100 pb-8 pt-20 text-stone-900">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              {/* <span className="grid h-8 w-8 place-items-center rounded-full border border-[#e63946]/60">
                <span className="h-2 w-2 rounded-full bg-[#e63946]" />
              </span> */}
              <img
              src={logoImg}
              alt="Bills.Peru"
              width={40}
              height={40}
              className='rounded-full'
            />
              <span className="font-display text-xl">BILLS.Peru</span>
            </div>
            <p className="mt-6 max-w-sm text-pretty text-stone-600">
              Fabricantes directos de calzado 100% cuero vacuno en
              Arequipa, Perú. Vendemos al por menor y al por mayor.
              Envíos a todo el país.
            </p>
            <p className="mt-3 text-sm font-medium text-stone-700">
              {channel.sede}
            </p>

            <a
              href={`https://wa.me/${channel.whatsappE164}?text=${encodeURIComponent('Hola BILLS, quiero suscribirme al catálogo')}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-stone-700 shadow-sm transition hover:border-[#e63946] hover:text-[#e63946]"
            >
              <span className="grid h-2 w-2 place-items-center">
                <span className="h-2 w-2 animate-ping rounded-full bg-[#25D366]/70" />
              </span>
              Recibir catálogo por WhatsApp
            </a>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500">Líneas</h4>
            <ul className="mt-5 space-y-3 text-sm text-stone-700">
              {categories.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <a
                    href="#categorias"
                    data-cursor="hover"
                    className="hover:text-[#e63946]"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500">Compañía</h4>
            <ul className="mt-5 space-y-3 text-sm text-stone-700">
              <li>
                <a href="#proceso" data-cursor="hover" className="hover:text-[#e63946]">
                  Fabricación
                </a>
              </li>
              <li>
                <a href="#historias" data-cursor="hover" className="hover:text-[#e63946]">
                  Clientes
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${channel.whatsappE164}?text=Hola%20BILLS%2C%20quiero%20mayorista`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="hover:text-[#e63946]"
                >
                  Mayoristas
                </a>
              </li>
              <li>
                <a href="#contacto" data-cursor="hover" className="hover:text-[#e63946]">
                  Pedido
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500">Contacto</h4>
            <ul className="mt-5 space-y-3 text-sm text-stone-700">
              <li>
                <a
                  href={`https://wa.me/${channel.whatsappE164}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="hover:text-[#e63946]"
                >
                  WhatsApp
                </a>
              </li>
              <li className="text-stone-700">{channel.whatsapp}</li>
              <li className="text-xs uppercase tracking-[0.18em] text-stone-500">
                Lun–Sáb · 9:00–18:00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-stone-300 pt-6 text-xs uppercase tracking-[0.2em] text-stone-500 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} BILLS Perú · Arequipa, Perú.</p>
          <p>Orgullosamente arequipeños · Hecho a mano en el Perú.</p>
        </div>

        <p className="mt-12 font-display text-[18vw] leading-none tracking-tighter text-stone-200 md:text-[12vw]">
          BILLS<span className="text-stone-300">.PERU</span>
        </p>
      </div>
    </footer>
  )
}
