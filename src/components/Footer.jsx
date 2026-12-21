import Icon from './Icon'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Formación', href: '#formacion' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Noticias', href: '#noticias' },
  { label: 'Contacto', href: '#contacto' },
]

const social = [
  { name: 'Facebook', icon: 'facebook' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'YouTube', icon: 'youtube' },
]

function Footer() {
  const scrollTo = (event, href) => {
    event.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0b1929] pt-16 pb-8 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/15 text-cyan ring-1 ring-cyan/30">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0-6h18" />
                </svg>
              </div>
              <div>
                <p className="font-bold">Joven Club</p>
                <p className="text-[11px] tracking-widest text-cyan/80 uppercase">Computación y Electrónica</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
              Acercando la tecnología, la formación y la innovación a cada comunidad. Construimos
              oportunidades digitales con un enfoque humano y cercano.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {social.map((item) => (
                <a
                  key={item.name}
                  href="#contacto"
                  onClick={(e) => scrollTo(e, '#contacto')}
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:border-cyan/40 hover:bg-cyan/10 hover:text-cyan"
                >
                  <Icon name={item.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold tracking-wide uppercase">Navegación</h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-sm text-white/55 transition hover:text-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold tracking-wide uppercase">Contacto</h3>
            <ul className="space-y-4 text-sm text-white/55">
              <li className="flex gap-3">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                +53 0000 0000
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                contacto@ejemplo.jovenclub.cu
              </li>
              <li className="flex gap-3">
                <Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                Dirección de ejemplo, ciudad
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Joven Club de Computación y Electrónica. Todos los derechos reservados.</p>
          <p>Contacto y redes sociales: valores provisionales editables.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
